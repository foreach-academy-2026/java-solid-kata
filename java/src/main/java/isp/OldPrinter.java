package isp;

public class OldPrinter implements Printable {
    @Override
    public String print(String content) {
        return "printing: " + content;
    }
}
