package dip;

public class NotificationService {
    private final MessageSender sender;

    public NotificationService(MessageSender sender) {
        this.sender = sender;
    }

    public String notify(String message) {
        return sender.send(message);
    }
}
