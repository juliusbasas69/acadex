package com.acadex.backend.dto.response;

import java.util.List;

import lombok.Builder;

@Builder
public record PageResponseDto<T>(

    List<T> content,

    PaginationResponseDto pagination
) {  
}
