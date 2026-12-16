package isp;

public class OldPrinter implements Printer {
    @Override
    public String print(String content) {
        return "printing: " + content;
    }
}
