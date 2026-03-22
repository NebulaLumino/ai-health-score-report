import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { customerName, productUsageMetrics, supportTicketVolume, contractDetails, npsScore } = await req.json();
    if (!customerName?.trim()) {
      return NextResponse.json({ error: "Customer name is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert Customer Success analyst specializing in health scoring and churn prediction. Generate data-driven health score reports with actionable recommendations.`,
        },
        {
          role: "user",
          content: `Generate a customer health score report:

**Customer Name:** ${customerName}
**Product Usage Metrics:** ${productUsageMetrics || "Not specified"}
**Support Ticket Volume:** ${supportTicketVolume || "Not specified"}
**Contract Details:** ${contractDetails || "Not specified"}
**NPS Score:** ${npsScore || "Not provided"}

Generate a complete health score report including:

## Health Score Overview
- Overall health score (0-100)
- Score interpretation (green/yellow/red)
- Key risk summary

## Dimension Breakdown
### Product Adoption Score (0-100)
- Analysis based on ${productUsageMetrics || "usage data"}
- Benchmarks for this score
- What drives this score up/down

### Engagement Score (0-100)
- Login frequency, feature usage
- Active user count
- Usage trends

### Support Burden Score (0-100)
- Analysis based on ${supportTicketVolume || "support data"}
- Support cost per account
- Escalation frequency

### Commercial Health Score (0-100)
- Analysis based on ${contractDetails || "contract data"}
- MRR/ARR health
- Renewal timeline risk

## Churn Risk Rating
- Overall churn risk (Green / Yellow / Red)
- Risk factors identified
- Time-sensitive triggers

## Recommended CS Actions
- Immediate actions (next 7 days)
- Short-term actions (next 30 days)
- Long-term playbook

## Expansion Opportunities
- Where upsell potential exists
- Seat expansion signals
- Premium feature adoption triggers

Format with clear ### headers and specific recommendations.`,
        },
      ],
      max_tokens: 1400,
      temperature: 0.7,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
