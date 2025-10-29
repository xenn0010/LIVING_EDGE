import OpenAI from 'openai';
import chalk from 'chalk';

let openai = null;

// Initialize OpenAI client
function getOpenAIClient() {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.log(chalk.yellow('⚠️  OpenAI API key not found. AI insights will be disabled.'));
      console.log(chalk.gray('   Set OPENAI_API_KEY in your .env file to enable AI insights.\n'));
      return null;
    }
    openai = new OpenAI({ apiKey });
  }
  return openai;
}

// Generate insights from monitoring data
export async function generateInsights(monitoringData) {
  const client = getOpenAIClient();

  // Fallback to rule-based insights if OpenAI not available
  if (!client) {
    return generateRuleBasedInsights(monitoringData);
  }

  try {
    const { endpoint, stats, results, baseline, isAnomalous, deviation } = monitoringData;

    const prompt = `You are an expert DevOps engineer analyzing edge function performance data.

Endpoint: ${endpoint}
Current Performance:
- Average Latency: ${stats.avgLatency}ms
- Min Latency: ${stats.minLatency}ms
- Max Latency: ${stats.maxLatency}ms
- P95 Latency: ${stats.p95Latency}ms
- Success Rate: ${stats.successRate}%

Regional Breakdown:
${results.map(r => `- ${r.region}: ${r.latency}ms (${r.success ? '✓' : '✗'})`).join('\n')}

${baseline ? `Baseline: ${baseline.avgLatency}ms` : 'No baseline yet'}
${isAnomalous ? `⚠️ ANOMALY DETECTED: ${deviation > 0 ? '+' : ''}${(deviation * 100).toFixed(1)}% deviation` : ''}

Provide 2-3 actionable insights about:
1. Performance patterns across regions
2. Potential bottlenecks or issues
3. Optimization recommendations

Keep it concise (2-3 sentences per insight) and actionable.`;

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a concise DevOps expert providing actionable edge function performance insights. Use emojis sparingly and be direct.'
        },
        { role: 'user', content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    return {
      type: 'ai',
      insights: response.choices[0].message.content.trim(),
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.log(chalk.yellow(`⚠️  AI insights failed: ${error.message}`));
    return generateRuleBasedInsights(monitoringData);
  }
}

// Rule-based insights (fallback when OpenAI not available)
function generateRuleBasedInsights(monitoringData) {
  const { stats, results, baseline, isAnomalous, deviation } = monitoringData;
  const insights = [];

  // Performance insights
  if (stats.avgLatency < 100) {
    insights.push('✅ Excellent performance - Average latency under 100ms across all regions');
  } else if (stats.avgLatency < 300) {
    insights.push('⚡ Good performance - Latency within acceptable range');
  } else {
    insights.push('⚠️ Slow response times detected - Consider optimization');
  }

  // Regional variance insights
  const variance = stats.maxLatency - stats.minLatency;
  if (variance > 200) {
    insights.push(`🌍 High regional variance (${variance}ms spread) - Some regions experiencing significantly slower responses`);
  } else {
    insights.push('🌍 Consistent performance across all regions');
  }

  // Anomaly insights
  if (isAnomalous) {
    if (deviation > 0) {
      insights.push(`🚨 Performance degradation detected: ${(deviation * 100).toFixed(1)}% slower than baseline - Investigate recent changes`);
    } else {
      insights.push(`📈 Performance improvement: ${Math.abs(deviation * 100).toFixed(1)}% faster than baseline`);
    }
  } else if (baseline) {
    insights.push(`✓ Performance within normal range (baseline: ${baseline.avgLatency}ms)`);
  }

  // Success rate insights
  if (stats.successRate < 100) {
    const failedRegions = results.filter(r => !r.success).map(r => r.region);
    insights.push(`❌ Failures detected in: ${failedRegions.join(', ')} - Check endpoint availability`);
  }

  return {
    type: 'rule-based',
    insights: insights.join('\n\n'),
    timestamp: new Date().toISOString()
  };
}

// Generate summary insights for multiple endpoints
export async function generateSummaryInsights(allEndpointsData) {
  const client = getOpenAIClient();

  if (!client || allEndpointsData.length === 0) {
    return null;
  }

  try {
    const summary = allEndpointsData.map(data => ({
      endpoint: data.endpoint,
      avgLatency: data.stats.avgLatency,
      successRate: data.stats.successRate,
      isAnomalous: data.isAnomalous
    }));

    const prompt = `You are analyzing overall edge function health for a Netlify site.

Endpoints Summary:
${summary.map(s => `- ${s.endpoint}: ${s.avgLatency}ms avg, ${s.successRate}% success${s.isAnomalous ? ' [ANOMALY]' : ''}`).join('\n')}

Provide 2-3 high-level insights about:
1. Overall system health
2. Any concerning patterns
3. Recommended actions

Be concise and actionable (2-3 sentences total).`;

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a concise DevOps expert. Provide brief, actionable insights.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 200,
      temperature: 0.7
    });

    return response.choices[0].message.content.trim();

  } catch (error) {
    return null;
  }
}

// Generate predictive insights based on trends
export async function generatePredictiveInsights(historicalData) {
  const client = getOpenAIClient();

  if (!client || historicalData.length < 3) {
    return null;
  }

  try {
    const trend = historicalData.map((data, index) => ({
      timestamp: data.timestamp,
      avgLatency: data.stats.avgLatency,
      index
    }));

    const latencies = trend.map(t => t.avgLatency);
    const avgChange = (latencies[latencies.length - 1] - latencies[0]) / latencies.length;

    const prompt = `Analyze this latency trend over ${historicalData.length} monitoring cycles:

${trend.map(t => `Cycle ${t.index + 1}: ${t.avgLatency}ms`).join('\n')}

Average change per cycle: ${avgChange.toFixed(2)}ms

Predict:
1. Is this trend concerning?
2. What might happen in the next few cycles?
3. Should action be taken now?

Be brief (2-3 sentences).`;

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a predictive analytics expert. Be concise and actionable.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 150,
      temperature: 0.7
    });

    return response.choices[0].message.content.trim();

  } catch (error) {
    return null;
  }
}
