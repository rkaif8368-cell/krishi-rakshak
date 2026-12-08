import { generateText, Output } from 'ai'
import { z } from 'zod'

export const maxDuration = 60

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English', hi: 'Hindi', bn: 'Bengali', mr: 'Marathi', ta: 'Tamil', te: 'Telugu',
  gu: 'Gujarati', pa: 'Punjabi', kn: 'Kannada', or: 'Odia', ml: 'Malayalam', as: 'Assamese',
}

const MAX_IMAGE_CHARS = 7_500_000
const DATA_URL = /^data:(image\/(?:jpeg|png|webp|heic|heif));base64,([A-Za-z0-9+/=]+)$/

const requestSchema = z.object({
  image: z.string().max(MAX_IMAGE_CHARS),
  cropName: z.string().trim().min(1).max(60),
  symptoms: z.array(z.string().max(60)).max(10).default([]),
  lang: z.string().max(4).default('en'),
})

const diagnosisSchema = z.object({
  isPlant: z.boolean().describe('False if the photo does not show a plant, leaf, fruit, or crop'),
  healthy: z.boolean().describe('True if no disease, pest, or deficiency is visible'),
  diagnosis: z.string().describe('Most likely disease, pest, or disorder name, with local/common name in brackets if known'),
  confidence: z.enum(['low', 'medium', 'high']),
  severity: z.enum(['none', 'mild', 'moderate', 'severe']),
  causeTypes: z.array(z.enum(['weather', 'humidity', 'water', 'pests', 'nutrients', 'pathogen'])),
  whatISee: z.array(z.string()).describe('Visible signs in the photo that support the diagnosis'),
  causes: z.array(z.string()).describe('Why it happens: pathogen, weather, humidity, watering, pest, or nutrient reasons'),
  treatment: z.array(z.string()).describe('Safe first steps, prefer cultural and organic options first; name chemical class only generally'),
  prevention: z.array(z.string()),
  alternatives: z.array(z.string()).describe('Other possible conditions that look similar'),
  spreadRisk: z.string().describe('How fast it can spread to nearby plants in current conditions'),
})

export type Diagnosis = z.infer<typeof diagnosisSchema>

export async function POST(req: Request) {
  const parsed = requestSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: 'Invalid request.' }, { status: 400 })

  const { image, cropName, symptoms, lang } = parsed.data
  const match = DATA_URL.exec(image)
  if (!match) return Response.json({ error: 'Please upload a JPG, PNG, or WEBP photo.' }, { status: 400 })

  const language = LANGUAGE_NAMES[lang] ?? 'English'

  try {
    const { output } = await generateText({
      model: 'google/gemini-3.5-flash',
      system:
        'You are an experienced Indian plant pathologist and agronomist helping smallholder farmers. ' +
        'Diagnose crop diseases, pests, and nutrient deficiencies from photos. Be honest about uncertainty: ' +
        'if the photo is blurry or ambiguous, use low confidence and list alternatives. Never invent brand names or exact dosages; ' +
        'recommend confirming chemicals with the local Krishi Vigyan Kendra. Keep every bullet short and simple for a farmer. ' +
        `Write all text fields in ${language}.`,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text:
                `Crop stated by farmer: ${cropName}.` +
                (symptoms.length ? ` Farmer also observed: ${symptoms.join(', ')}.` : '') +
                ' Diagnose what is wrong with this plant and explain kis kaaran se hota hai (why it happens).',
            },
            { type: 'file', mediaType: match[1], data: match[2] },
          ],
        },
      ],
      output: Output.object({ schema: diagnosisSchema }),
    })

    return Response.json(output)
  } catch (error) {
    console.error('[diagnose] failed', error)
    return Response.json({ error: 'Could not analyse the photo right now. Please try again.' }, { status: 502 })
  }
}
