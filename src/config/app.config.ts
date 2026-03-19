import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  name: process.env.APP_NAME ?? 'deep-search-agent',
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  claudeModel: process.env.CLAUDE_MODEL ?? 'claude-sonnet-4-6',
  search: {
    serpapiKey: process.env.SERPAPI_KEY,
    tavilyApiKey: process.env.TAVILY_API_KEY,
    braveSearchApiKey: process.env.BRAVE_SEARCH_API_KEY,
  },
}));
