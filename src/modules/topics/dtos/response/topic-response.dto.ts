import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TopicType } from '../../enums/topic-type.enum';
import { ChildTopicResponseDto } from './child-topic-response.dto';
import { PositionResponseDto } from './position-response.dto';
import { ResourceResponseDto } from './resource-response.dto';

export class TopicResponseDto {
  @ApiProperty({
    example: 'html-basics',
    description: 'Unique topic ID used by the application.',
  })
  id: string;

  @ApiProperty({
    example: 'HTML Basics',
    description: 'Internal topic name.',
  })
  name: string;

  @ApiProperty({
    example: 'HTML',
    description: 'Display label shown on the roadmap UI.',
  })
  label: string;

  @ApiProperty({
    example: 'Learn the basics of HTML structure and semantic elements.',
    description: 'Topic description.',
  })
  description: string;

  @ApiProperty({
    enum: TopicType,
    example: TopicType.TOPIC,
    description: 'Topic type.',
  })
  type: TopicType;

  @ApiProperty({
    example: 'frontend-roadmap',
    description: 'ID of the roadmap this topic belongs to.',
  })
  roadmapId: string;

  @ApiProperty({
    type: PositionResponseDto,
    description: 'Topic position in the roadmap canvas.',
  })
  position: PositionResponseDto;

  @ApiProperty({
    type: [ResourceResponseDto],
    description: 'Learning resources related to this topic.',
  })
  resources: ResourceResponseDto[];

  @ApiProperty({
    type: [ChildTopicResponseDto],
    description: 'Child or related topics.',
  })
  childTopics: ChildTopicResponseDto[];

  @ApiPropertyOptional({
    example: '2026-06-14T09:41:54.000Z',
    description: 'Date when the topic was created.',
  })
  createdAt?: string;

  @ApiPropertyOptional({
    example: '2026-06-14T09:41:54.000Z',
    description: 'Date when the topic was last updated.',
  })
  updatedAt?: string;
}
