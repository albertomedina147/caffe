// Amor 💖
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, 
  IonAccordion, IonItem, IonLabel, IonImg } from '@ionic/react';

export default function Destinos() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Destinos Misteriosos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonAccordionGroup expand="inset">
          <IonAccordion value="stonehenge">
            <IonItem slot="header">
              <IonLabel>Stonehenge</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              <IonImg src="https://upload.wikimedia.org/wikipedia/commons/d/d2/Stonehenge2007_07_30.jpg" alt="Stonehenge" />
              <p>Monumento megalítico en Inglaterra lleno de misterios astronómicos.</p>
            </div>
          </IonAccordion>

          <IonAccordion value="triangulo">
            <IonItem slot="header">
              <IonLabel>Triángulo de las Bermudas</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              <IonImg src="https://upload.wikimedia.org/wikipedia/commons/0/00/Bermuda_Triangle_map.png" alt="Triángulo de las Bermudas" />
              <p>Área legendaria del Atlántico donde desaparecen barcos y aviones.</p>
            </div>
          </IonAccordion>

          <IonAccordion value="machu">
            <IonItem slot="header">
              <IonLabel>Machu Picchu</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              <IonImg src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Machu_Picchu%2C_Peru.jpg" alt="Machu Picchu" />
              <p>Ciudadela inca en Perú, considerada una de las maravillas del mundo.</p>
            </div>
          </IonAccordion>

          <IonAccordion value="nazca">
            <IonItem slot="header">
              <IonLabel>Líneas de Nazca</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              <IonImg src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Nazca_colibri.jpg" alt="Líneas de Nazca" />
              <p>Enigmáticos geoglifos en Perú, visibles solo desde el aire.</p>
            </div>
          </IonAccordion>
        </IonAccordionGroup>
      </IonContent>
    </IonPage>
  );
}
