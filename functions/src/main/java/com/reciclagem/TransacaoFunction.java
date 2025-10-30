package com.reciclagem;

import com.google.cloud.functions.HttpFunction;
import com.google.cloud.functions.HttpRequest;
import com.google.cloud.functions.HttpResponse;
import com.google.firebase.cloud.FirestoreClient;
import com.google.firebase.FirebaseApp;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseOptions;
import com.google.gson.Gson;
import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ExecutionException;

public class TransacaoFunction implements HttpFunction {
  private static final Gson gson = new Gson();
  private static com.google.firebase.cloud.Firestore db;

  static {
    try {
      FirebaseOptions options = FirebaseOptions.builder()
        .setCredentials(GoogleCredentials.getApplicationDefault())
        .build();
      FirebaseApp.initializeApp(options);
      db = FirestoreClient.getFirestore();
    } catch (Exception e) {
      e.printStackTrace();
    }
  }

  @Override
  public void service(HttpRequest request, HttpResponse response) throws IOException {
    if ("POST".equals(request.getMethod())) {
      Map<String, Object> body = gson.fromJson(request.getReader(), Map.class);
      double peso = Double.parseDouble(body.get("pesoKg").toString());
      String materialId = body.get("materialId").toString();
      double preco = getPrecoMaterial(materialId);  // Query Firestore
      Map<String, Object> transacao = Map.of(
        "materialId", materialId,
        "tipo", body.get("tipo"),
        "pesoKg", peso,
        "valorTotal", peso * preco,
        "dataHora", com.google.cloud.Timestamp.now(),
        "usuarioId", body.get("usuarioId")
      );
      db.collection("transacoes").add(transacao).get();
      response.getWriter().write("{\"success\": true}");
    }
  }

  private double getPrecoMaterial(String id) {
    try {
      return db.collection("materiais").document(id).get().get().getDouble("precoPorKg");
    } catch (Exception e) {
      return 2.0;  // Default
    }
  }
}