package srp;

import java.io.PrintWriter;

public class InvoiceFileStorage {
    public void saveToFile(Invoice invoice, String path) {
        try (PrintWriter writer = new PrintWriter(path)) {
            writer.println(invoice.summary());
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
