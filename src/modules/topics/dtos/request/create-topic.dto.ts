import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { TopicType } from '../../enums/topic-type.enum';
import { PositionDto } from './position.dto';
import { ResourceDto } from './resource.dto';
import { ChildTopicDto } from './child-topic.dto';

export class CreateTopicDto {
  @ApiProperty({
    example: 'html-basics',
    description: 'Unique topic ID used by the application.',
  })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({
    example: 'HTML Basics',
    description: 'Internal topic name.',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'HTML',
    description: 'Display label shown on the roadmap UI.',
  })
  @IsString()
  @IsNotEmpty()
  label: string;

  @ApiProperty({
    example: 'Learn the basics of HTML structure and semantic elements.',
    description: 'Topic description.',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    enum: TopicType,
    example: TopicType.TOPIC,
    description: 'Topic type. Allowed values are topic and subtopic.',
  })
  @IsEnum(TopicType)
  type: TopicType;

  @ApiProperty({
    example: 'frontend-roadmap',
    description: 'ID of the roadmap this topic belongs to.',
  })
  @IsString()
  @IsNotEmpty()
  roadmapId: string;

  @ApiProperty({
    type: PositionDto,
    description: 'Topic position in the roadmap canvas.',
  })
  @ValidateNested()
  @Type(() => PositionDto)
  position: PositionDto;

  @ApiPropertyOptional({
    type: [ResourceDto],
    description: 'Learning resources related to this topic.',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ResourceDto)
  resources?: ResourceDto[];

  @ApiPropertyOptional({
    type: [ChildTopicDto],
    description: 'Child or related topics.',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChildTopicDto)
  childTopics?: ChildTopicDto[];
}
