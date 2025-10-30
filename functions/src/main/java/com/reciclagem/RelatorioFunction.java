package com.reciclagem;

import com.google.cloud.functions.HttpFunction;
import com.google.cloud.functions.HttpRequest;
import com.google.cloud.functions.HttpResponse;
import com.google.firebase.cloud.FirestoreClient;
import com.google.gson.Gson;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class RelatorioFunction implements HttpFunction {
  private static final Gson gson = new Gson();
  private static com.google.firebase.cloud.Firestore db = FirestoreClient.getFirestore();

  @Override
  public void service(HttpRequest request, HttpResponse response) throws IOException {
    if ("GET".equals(request.getMethod())) {
      String periodo = request.getFirstParameter("periodo");
      // Query similar a frontend, agregue peso/valor
      // Ex: ApiStream query = db.collection("transacoes").whereGreaterThan("dataHora", inicio).stream();
      // Map<String, Object> relatorio = Map.of("totalPeso", ..., "totalValor", ...);
      response.getWriter().write(gson.toJson(Map.of("periodo", periodo, "data", "exemplo")));
    }
  }
}