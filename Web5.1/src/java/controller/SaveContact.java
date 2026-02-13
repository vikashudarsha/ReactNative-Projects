/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/Servlet.java to edit this template
 */
package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Contacts;
import hibernate.HibernateUtil;
import java.io.IOException;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Session;
import org.hibernate.SessionFactory;



/**
 *
 * @author Vikash Udarsha
 */
@WebServlet(name = "SaveContact", urlPatterns = {"/SaveContact"})
public class SaveContact extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
    Gson gson = new Gson();
    JsonObject contactJSON = gson.fromJson(request.getReader(), JsonObject.class);
    
        String mobile = contactJSON.get("mobile").getAsString();
        String first_name = contactJSON.get("first_name").getAsString();
        String last_name = contactJSON.get("last_name").getAsString();
      


    }
//@Override
//protected void doGet(HttpServletRequest request, HttpServletResponse response) 
//        throws ServletException, IOException {
//
//    SessionFactory sf = HibernateUtil.getSessionFactory();
//    Session s = sf.openSession();
//
//    Contacts c = new Contacts();
//    c.setMobile("0771122233");
//    c.setFirstName("Sahan");
//    c.setLastName("Perera");
//    c.setCompany("ABC");
//    c.setCreatedOn(new Date());
//
//    s.save(c);
//    s.beginTransaction().commit();
//    s.close();
//}
//    
    


   
}
