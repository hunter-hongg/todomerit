package io.github.com.hunter_hongg.merit.json;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Status {
    private String status;
    private Boolean isSuccess;
}