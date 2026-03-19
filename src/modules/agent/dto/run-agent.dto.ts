import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class RunAgentDto {
  @ApiProperty({
    description: 'The task or question for the agent to research and answer',
    example: 'What are the most cited papers on transformer architecture published in 2025?',
  })
  @IsString()
  @IsNotEmpty()
  task: string;

  @ApiPropertyOptional({
    description: 'Maximum number of agentic steps allowed',
    default: 10,
    minimum: 1,
    maximum: 50,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(50)
  @Type(() => Number)
  maxSteps?: number = 10;

  @ApiPropertyOptional({
    description: 'Additional instructions or context for the agent',
    example: 'Prioritize academic sources and include publication dates',
  })
  @IsOptional()
  @IsString()
  additionalContext?: string;
}
