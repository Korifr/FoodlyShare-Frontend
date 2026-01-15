import React, { useEffect } from "react";
import api from "../../api/lib/axios";

const TestRefresh: React.FC = () => {
  useEffect(() => {
    const test = async () => {
      try {
        console.log("Première requête...");
        const res1 = await api.get("/user/me");
        console.log("Résultat 1:", res1.data);

        // Attendre 12 secondes pour dépasser l'expiration du JWT
        await new Promise(res => setTimeout(res, 12000));

        console.log("Deuxième requête après expiration...");
        const res2 = await api.get("/user/me");
        console.log("Résultat 2:", res2.data);

      } catch (err) {
        console.error(err);
      }
    };
    test();
  }, []);

  return <div>Check console pour le test du refresh token</div>;
};

export default TestRefresh;
