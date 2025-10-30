package com.reciclagem;

import com.google.cloud.functions.HttpFunction;
import com.google.cloud.functions.HttpResponse;
import com.google.firebase.cloud.FirestoreClient;
import java.io.IOException;
import java.util.Map;

public class SeedFunction implements HttpFunction {
  private static com.google.firebase.cloud.Firestore db = FirestoreClient.getFirestore();

  @Override
  public void service(com.google.cloud.functions.HttpRequest request, HttpResponse response) throws IOException {
    // Seed materiais
    db.collection("materiais").add(Map.of("nome", "Plástico", "precoPorKg", 2.00));
    db.collection("materiais").add(Map.of("nome", "Alumínio (latas)", "precoPorKg", 6.30));
    db.collection("materiais").add(Map.of("nome", "Alumínio (panelas)", "precoPorKg", 9.50));
    db.collection("materiais").add(Map.of("nome", "Chumbo", "precoPorKg", 6.40));
    db.collection("materiais").add(Map.of("nome", "Cobre", "precoPorKg", 31.00));
    db.collection("materiais").add(Map.of("nome", "Papelão", "precoPorKg", 0.50));
    response.getWriter().write("Seed completado!");
  }
}