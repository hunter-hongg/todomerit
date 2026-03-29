package io.github.hunter_hongg.merit.init;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import jakarta.annotation.PostConstruct;

@Component
public class TableInitializer {

    private final JdbcTemplate jdbcTemplate;

    public TableInitializer(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostConstruct // 容器启动后自动执行
    public void initTable() {
        String sql = """
            CREATE TABLE IF NOT EXISTS history (
                id BIGSERIAL PRIMARY KEY,
                reason TEXT,
                is_add BOOLEAN,
                change_merit BIGINT
            )
        """;
        
        jdbcTemplate.execute(sql);
    }
}