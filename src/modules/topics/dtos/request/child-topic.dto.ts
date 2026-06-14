import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { TopicType } from '../../enums/topic-type.enum';

export class ChildTopicDto {
  @ApiProperty({
    example: 'css-basics',
    description: 'ID of the child or related target topic.',
  })
  @IsString()
  @IsNotEmpty()
  targetId: string;

  @ApiProperty({
    enum: TopicType,
    example: TopicType.SUBTOPIC,
    description:
      'Relationship type between the current topic and the target topic.',
  })
  @IsEnum(TopicType)
  relation: TopicType;
}
