package srp;

import java.io.PrintWriter;

public class InvoiceFileStorage {

    public void saveToFile(Invoice invoice, String path) {
        try (PrintWriter w = new PrintWriter(path)) {
            w.println(invoice.summary());
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
