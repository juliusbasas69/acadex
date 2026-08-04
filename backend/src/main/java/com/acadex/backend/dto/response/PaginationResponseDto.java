package com.acadex.backend.dto.response;

import lombok.Builder;

@Builder
public record PaginationResponseDto(
    int page,
    int totalPages,
    long totalElements,
    boolean hasNext,
    boolean hasPrevious
) {
}
