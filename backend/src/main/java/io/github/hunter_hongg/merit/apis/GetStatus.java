package io.github.com.hunter_hongg.merit.apis;

import io.github.com.hunter_hongg.merit.json.Status;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GetStatus {
    @GetMapping("/api/status")
    public Status getStatus() {
        return new Status("ok", true);
    }
}