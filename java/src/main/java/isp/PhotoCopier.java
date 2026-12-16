package isp;

public class PhotoCopier implements Printer, Scanner {
    @Override
    public String print(String content) {
        return "printing: " + content;
    }

    @Override
    public String scan(String content) {
        return "scanning: " + content;
    }
}
