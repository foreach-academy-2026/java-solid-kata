package srp;

public class EmailService {

    public void send(Invoice invoice, String to) {
        System.out.println("Email to " + to + ": " + invoice.summary());
    }
}
