import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import {
  ApiWrappedErrorResponses,
  ApiWrappedResponse,
} from '../../common/decorators/api-wrapped-response.decorator';
import { CreateRoadmapDto } from './dtos/request/create-roadmap.dto';
import { RoadmapResponseDto } from './dtos/response/roadmap-response.dto';
import { RoadmapMapper } from './mappers/roadmap.mapper';
import { RoadmapsService } from './roadmaps.service';

@ApiTags('Roadmaps')
@Controller({ path: 'roadmaps', version: '1' })
export class RoadmapsController {
  constructor(private readonly roadmapsService: RoadmapsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a roadmap',
    description: 'Creates a new roadmap.',
  })
  @ApiBody({
    type: CreateRoadmapDto,
    description: 'Roadmap creation payload.',
  })
  @ApiWrappedResponse(RoadmapResponseDto, {
    status: 201,
    description: 'Roadmap created successfully.',
  })
  @ApiWrappedErrorResponses()
  async create(
    @Body() createRoadmapDto: CreateRoadmapDto,
  ): Promise<RoadmapResponseDto> {
    const roadmap = await this.roadmapsService.create(createRoadmapDto);

    return RoadmapMapper.toResponseDto(roadmap);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List roadmaps',
    description: 'Returns all roadmaps in the system.',
  })
  @ApiWrappedResponse(RoadmapResponseDto, {
    status: 200,
    description: 'Array of roadmaps returned successfully.',
    isArray: true,
  })
  @ApiWrappedErrorResponses()
  async findAll(): Promise<RoadmapResponseDto[]> {
    const roadmaps = await this.roadmapsService.findAll();

    return RoadmapMapper.toResponseDtoList(roadmaps);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get one roadmap',
    description: 'Returns a single roadmap by its application ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Roadmap ID.',
    example: 'frontend-roadmap',
  })
  @ApiWrappedResponse(RoadmapResponseDto, {
    status: 200,
    description: 'Roadmap returned successfully.',
  })
  @ApiWrappedErrorResponses()
  async findOne(@Param('id') id: string): Promise<RoadmapResponseDto> {
    const roadmap = await this.roadmapsService.findOne(id);

    return RoadmapMapper.toResponseDto(roadmap);
  }
}
