import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber, IsArray, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class DeepSearchDto {
  @ApiProperty({
    description: 'The main research query or topic',
    example: 'What are the latest advances in quantum computing in 2026?',
  })
  @IsString()
  @IsNotEmpty()
  query: string;

  @ApiPropertyOptional({
    description: 'Maximum number of search iterations',
    default: 3,
    minimum: 1,
    maximum: 10,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  @Type(() => Number)
  maxIterations?: number = 3;

  @ApiPropertyOptional({
    description: 'Maximum number of sources to analyze per iteration',
    default: 5,
    minimum: 1,
    maximum: 20,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(20)
  @Type(() => Number)
  sourcesPerIteration?: number = 5;

  @ApiPropertyOptional({
    description: 'Additional context or constraints for the search',
    example: 'Focus on peer-reviewed research and recent publications',
  })
  @IsOptional()
  @IsString()
  context?: string;

  @ApiPropertyOptional({
    description: 'Specific domains to include in search',
    example: ['arxiv.org', 'nature.com'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  includeDomains?: string[];

  @ApiPropertyOptional({
    description: 'Specific domains to exclude from search',
    example: ['reddit.com'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  excludeDomains?: string[];
}
