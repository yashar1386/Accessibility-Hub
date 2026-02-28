package Startup2.coursework.dto;

import lombok.Data;
import java.util.List;

@Data
public class ChartResponse {
    private List<String> months;
    private List<Integer> scores;
}