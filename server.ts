import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client with required User-Agent
let aiClient: GoogleGenAI | null = null;

function getAi(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 2. AI Admission Counselor Endpoint
app.post('/api/counselor', async (req, res) => {
  try {
    const { message, userProfile, currentOptionForm } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const ai = getAi();
    if (!ai) {
      // Fallback local expert response if Gemini API key is pending
      const fallbackResponse = generateLocalCounselorResponse(message, userProfile);
      res.json({ text: fallbackResponse });
      return;
    }

    const systemPrompt = `You are "Edulitics AI Counselor", the top Maharashtra MHT-CET Engineering Admissions & CAP Counselling expert advisor.
You possess authoritative knowledge of:
1. Maharashtra DTE / State CET Cell CAP Round rules (Round 1, 2, 3), Auto-Freeze, Self-Freeze, and Betterment (Float).
2. Category reservations (OPEN, OBC, SEBC, EWS, TFWS, SC, ST, VJNT, Defence, PwD).
3. Home University (HU) vs Other than Home University (OHU) quota rules (70:30 allocation for non-autonomous state institutes, state-level merit for autonomous).
4. Top Engineering Colleges in Maharashtra (COEP Tech Pune, VJTI Mumbai, PICT Pune, SPIT Mumbai, Walchand Sangli, Cummins Pune, VIT Pune, PCCOE Akurdi, DJ Sanghvi Mumbai, Thadomal Shahani, GCOE Aurangabad, RCOEM Nagpur).
5. Accurate cutoffs, average packages, branch comparisons (CS vs IT vs AI-DS vs ENTC vs Mech), and TFWS fee waiver benefits (< Rs 8 Lakh income requirement).

Current Student Profile:
- Full Name: ${userProfile?.fullName || 'Student'}
- MHT-CET Percentile: ${userProfile?.cetPercentile || 98.45}%ile (Rank ~${userProfile?.cetRank || 3850})
- Category: ${userProfile?.category || 'OPEN'}
- Home University: ${userProfile?.homeUniversity || 'SPPU'}
- Applied Quotas / Tags: ${(userProfile?.appliedTags || ['TFWS', 'EWS']).join(', ')}
${currentOptionForm ? `- Number of colleges in current option form: ${currentOptionForm.length}` : ''}

Response Guidelines:
- Be clear, practical, encouraging, and deeply informative.
- Give concrete recommendations with specific colleges and branches that match the student's percentile.
- Format with crisp headings, bullet points, and actionable tips.
- Explain DTE strategy: place Dream choices (Aspirational) at top, realistic Targets in middle, and secure Safe backups at the bottom.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const replyText = response.text || 'I analyzed your query regarding Maharashtra engineering admissions.';
    res.json({ text: replyText });
  } catch (error: any) {
    console.error('Counselor API Error:', error);
    // Graceful fallback to maintain app continuity
    const fallbackResponse = generateLocalCounselorResponse(req.body?.message || '', req.body?.userProfile);
    res.json({ text: fallbackResponse });
  }
});

// Helper fallback counselor responses
function generateLocalCounselorResponse(message: string, profile: any): string {
  const p = profile?.cetPercentile || 98.45;
  const q = message.toLowerCase();

  if (q.includes('coep') || q.includes('vjti')) {
    return `### Analysis for COEP Tech & VJTI Mumbai at **${p}%ile**:

1. **Computer Engineering / IT:**
   - COEP CS Closing: **~99.75%ile** (Open) | VJTI CS: **~99.80%ile**
   - At ${p}%ile, CS/IT at COEP/VJTI is an **Aspirational Choice**. Put them as Priority #1 & #2 in your CAP Option Form without hesitation!
   
2. **Electronics & Telecommunication (E&TC):**
   - COEP E&TC Closing: **~99.02%ile**
   - VJTI E&TC Closing: **~99.12%ile**
   - High chance of upgrade in CAP Round 2/3!

3. **Recommended Strategy:**
   - If you prefer Top Brand & Campus: Choose **COEP / VJTI E&TC or Electrical**.
   - If you strictly want CS/IT: Choose **PICT Pune CS/IT (99.25%ile target), VIT Pune CS (98.50%ile safe), or Cummins Pune CS (98.15%ile safe)**.`;
  }

  if (q.includes('tfws') || q.includes('fees')) {
    return `### TFWS (Tuition Fee Waiver Scheme) Guide:

- **What it is:** 100% Tuition Fee waiver for 5% supernumerary seats in every branch for candidates with family income < Rs 8,00,000/year.
- **Separate Choice Codes:** TFWS seats have choice code ending in **"T"** or specific TFWS codes (e.g. 600624510T).
- **Cutoffs:** TFWS cutoffs are typically **0.2 to 0.5%ile HIGHER** than General Open cutoff because everyone from Open, OBC, EWS competes together.
- **Tip:** Always fill both General Choice Code AND TFWS Choice Code for your preferred colleges.`;
  }

  return `### MHT-CET Admission Insights for **${p}%ile (${profile?.homeUniversity || 'SPPU'} - ${profile?.category || 'OPEN'})**:

1. **Top Safe Picks (High probability in Round 1):**
   - **Cummins College of Engg Pune**: CS / IT / AIDS (Cutoff: ~98.15%ile)
   - **PCCOE Pune (Akurdi)**: CS / AIML (Cutoff: ~98.15%ile)
   - **DJ Sanghvi Mumbai**: IT / AIDS (Cutoff: ~98.32%ile)

2. **Top Target Picks (Strong chance across Round 2/3):**
   - **PICT Pune**: E&TC (98.25%ile) & AIDS (99.30%ile)
   - **VIT Pune**: Computer Engg & AI-DS (98.50%ile)
   - **SPIT Mumbai**: E&TC (98.35%ile)

3. **Top Dream Picks (Must include in top 5 preferences):**
   - **COEP Tech Pune**: CS & E&TC
   - **VJTI Mumbai**: CS & IT
   - **PICT Pune**: Computer Engineering

*Feel free to ask me to analyze specific colleges, compare branches, or review your Option Form order!*`;
}

// 3. Vite Middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Edulitics Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
