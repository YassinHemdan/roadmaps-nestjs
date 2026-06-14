import { ApiProperty } from '@nestjs/swagger';

export class ResourceResponseDto {
  @ApiProperty({
    example: 'article',
    description: 'Resource type.',
  })
  type: string;

  @ApiProperty({
    example: 'HTML Introduction',
    description: 'Resource title.',
  })
  title: string;

  @ApiProperty({
    example: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    description: 'Resource URL.',
  })
  link: string;
}
