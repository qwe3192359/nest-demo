import { Injectable } from '@nestjs/common';
import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import type { Runnable } from '@langchain/core/runnables';

@Injectable()
export class AiService {
  private readonly chain: Runnable;

  constructor() {
    const prompt = PromptTemplate.fromTemplate(
      'What is a good name for a company that makes {product}?',
    );
    const model = new ChatOpenAI({
      modelName: process.env.MODEL_NAME || 'deepseek-v4-flash',
      apiKey: process.env.API_KEY,
      temperature: 0, // 设置温度为0，确保输出的确定性
      configuration: {
        baseURL: process.env.BASE_URL,
      },
    });
    this.chain = prompt.pipe(model).pipe(new StringOutputParser());
  }

  async runChain(query: string): Promise<string> {
    return this.chain.invoke({ query }) as Promise<string>;
  }
}
