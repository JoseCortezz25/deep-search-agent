import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AgentService } from './agent.service';
import { RunAgentDto } from './dto/run-agent.dto';

@ApiTags('agent')
@ApiBearerAuth()
@UseGuards(ThrottlerGuard)
@Controller('agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post('run')
  @ApiOperation({ summary: 'Run the deep search AI agent' })
  @ApiResponse({ status: 200, description: 'Agent execution result' })
  async runAgent(@Body() dto: RunAgentDto) {
    return this.agentService.run(dto);
  }
}
