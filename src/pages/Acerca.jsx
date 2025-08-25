// Amor ❤️
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent } from '@ionic/react';

export default function Acerca() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton /> {/* Este abre el Side Menu - amor ❤️ */}
          </IonButtons>
          <IonTitle>Acerca de Nosotros</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Bienvenido a nuestra cafetería</h2>
        <p>
          En <strong>Café Aromas</strong> creemos que cada taza de café cuenta una historia. 
          Nuestro compromiso es ofrecerte bebidas de la más alta calidad, preparadas con granos seleccionados 
          y un ambiente acogedor para que disfrutes cada momento.
        </p>
        <p>
          Nos apasiona la calidez, el buen servicio y el sabor único que nos distingue. 
          Queremos ser tu lugar favorito para compartir con amigos, trabajar o simplemente relajarte con una buena taza de café.
        </p>
      </IonContent>
    </IonPage>
  );
}
