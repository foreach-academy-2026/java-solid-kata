package dip;

import java.util.Objects;

public class NotificationService {

    private final MessageSender sender;

    public NotificationService(MessageSender sender) {
        this.sender = Objects.requireNonNull(sender, "sender must not be null");
    }

    public String notify(String message) {
        return sender.send(message);
    }
}
