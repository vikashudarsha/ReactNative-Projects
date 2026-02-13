package socket;

import com.google.gson.Gson;
import java.io.IOException;
import javax.websocket.OnClose;
import javax.websocket.OnError;
import javax.websocket.OnMessage;
import javax.websocket.OnOpen;
import javax.websocket.Session;
import javax.websocket.server.ServerEndpoint;
import model.User;

/**
 *
 * @author Vikash Udarsha
 */
@ServerEndpoint("/user")
public class UserEndPoint {

    @OnOpen
    public void onOpen(Session session) {
        System.out.println("WebSocket Connected");
    }

    @OnMessage
    public void onMessage(String message, Session session) throws IOException {
        System.out.println(message);
        
        if (message.equals("getUserData")) {
            
            User u1 = new User(1, "Sahan", "sahan@gmail.com");
            Gson gson = new Gson();
            String toJson = gson.toJson(u1);
            session.getAsyncRemote().sendText(toJson);
        }

    }

    @OnClose
    public void onClose(Session session) {
        System.out.println("Closed:" + session.getId());
    }

    @OnError
    public void onError(Session session, Throwable throwable) {

        System.out.println("Error on" + session.getId() + ">Error: " + throwable.getMessage());
    }

}
