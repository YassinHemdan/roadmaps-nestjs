import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import {
  ApiWrappedErrorResponses,
  ApiWrappedResponse,
} from '../../common/decorators/api-wrapped-response.decorator';
import { CreateTopicDto } from './dtos/request/create-topic.dto';
import { QueryTopicsDto } from './dtos/request/query-topics.dto';
import { TopicResponseDto } from './dtos/response/topic-response.dto';
import { TopicType } from './enums/topic-type.enum';
import { TopicMapper } from './mappers/topic.mapper';
import { TopicsService } from './topics.service';

@ApiTags('Topics')
@Controller({ path: 'topics', version: '1' })
export class TopicsController {
  constructor(private readonly topicsService: TopicsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a topic',
    description: 'Creates a new topic in the roadmap system.',
  })
  @ApiBody({
    type: CreateTopicDto,
    description: 'Topic creation payload.',
  })
  @ApiWrappedResponse(TopicResponseDto, {
    status: 201,
    description: 'Topic created successfully.',
  })
  @ApiWrappedErrorResponses()
  async create(
    @Body() createTopicDto: CreateTopicDto,
  ): Promise<TopicResponseDto> {
    const topic = await this.topicsService.create(createTopicDto);

    return TopicMapper.toResponseDto(topic);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List topics',
    description: 'Returns all topics, optionally filtered by query parameters.',
  })
  @ApiQuery({
    name: 'roadmapId',
    required: false,
    type: String,
    description: 'Filter topics by roadmap ID.',
    example: 'frontend-roadmap',
  })
  @ApiQuery({
    name: 'type',
    required: false,
    enum: TopicType,
    example: TopicType.TOPIC,
    description: 'Filter topics by topic type.',
  })
  @ApiWrappedResponse(TopicResponseDto, {
    status: 200,
    description: 'Array of topics returned successfully.',
    isArray: true,
  })
  @ApiWrappedErrorResponses()
  async findAll(@Query() query: QueryTopicsDto): Promise<TopicResponseDto[]> {
    const topics = await this.topicsService.findAll(query);

    return TopicMapper.toResponseDtoList(topics);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get one topic',
    description: 'Returns a single topic by its application ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Topic ID.',
    example: 'html-basics',
  })
  @ApiWrappedResponse(TopicResponseDto, {
    status: 200,
    description: 'Topic returned successfully.',
  })
  @ApiWrappedErrorResponses()
  async findOne(@Param('id') id: string): Promise<TopicResponseDto> {
    const topic = await this.topicsService.findOne(id);

    return TopicMapper.toResponseDto(topic);
  }
}
