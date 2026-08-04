package com.acadex.backend.dto.response;

import lombok.Builder;

@Builder
public record SuccessResponseDto(
   String message 
) { 
}
