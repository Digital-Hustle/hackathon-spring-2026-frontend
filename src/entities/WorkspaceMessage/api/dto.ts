interface SpringSortDto {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface MessageDto {
  content: string;
  ownedByUser: boolean;
}

export interface MessagesPageDto {
  content: MessageDto[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: SpringSortDto;
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  sort: SpringSortDto;
}

export interface GetMessagesResponseDto {
  messages: MessagesPageDto;
}

export interface SendMessageRequestDto {
  content: string;
}
