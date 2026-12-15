package isp;

public class PhotoCopier implements Printable, Scannable {
    @Override
    public String print(String content) {
        return "printing: " + content;
    }

    @Override
    public String scan(String content) {
        return "scanning: " + content;
    }
}
