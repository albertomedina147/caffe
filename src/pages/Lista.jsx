import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonBadge
} from '@ionic/react';
import { heart, heartOutline, copyOutline, trash } from 'ionicons/icons';

export default function ListaLugares({ lugares, onDelete, onDuplicate }) {
  const [favoritos, setFavoritos] = useState([]);

  const toggleFavorito = (index) => {
    if (favoritos.includes(index)) {
      setFavoritos(favoritos.filter(i => i !== index));
    } else {
      setFavoritos([...favoritos, index]);
    }
  };

  const duplicarProducto = (index) => {
    if (onDuplicate) {
      onDuplicate(index);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Productos Cafetería Amor ☕</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {lugares.length === 0 ? (
          <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '1.2rem', color: '#555' }}>
            No hay productos agregados aún ☕
          </p>
        ) : (
          <IonGrid>
            <IonRow>
              {lugares.map((lugar, index) => (
                <IonCol size="12" sizeMd="6" sizeLg="4" key={index}>
                  <IonCard
                    style={{
                      margin: '10px',
                      borderRadius: '12px',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                      transition: 'transform 0.2s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <div style={{
                      width: '100%',
                      height: '180px',
                      overflow: 'hidden',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: '#f5f5f5',
                      borderTopLeftRadius: '12px',
                      borderTopRightRadius: '12px'
                    }}>
                      <IonImg
                        src={lugar.foto}
                        alt={lugar.nombre}
                        style={{
                          width: '100%',
                          height: 'auto',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <IonCardHeader>
                      <IonCardTitle style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        {lugar.nombre}
                        {favoritos.includes(index) ? (
                          <IonIcon icon={heart} color="danger" onClick={() => toggleFavorito(index)} />
                        ) : (
                          <IonIcon icon={heartOutline} onClick={() => toggleFavorito(index)} />
                        )}
                      </IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>
                      {lugar.descripcion}
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                        <IonButton
                          color="danger"
                          size="small"
                          onClick={() => onDelete(index)}
                        >
                          <IonIcon icon={trash} slot="start" />
                          Eliminar
                        </IonButton>
                        <IonButton
                          color="tertiary"
                          size="small"
                          onClick={() => duplicarProducto(index)}
                        >
                          <IonIcon icon={copyOutline} slot="start" />
                          Duplicar
                        </IonButton>
                      </div>
                      {favoritos.includes(index) && (
                        <IonBadge color="danger" style={{ marginTop: '10px' }}>Favorito ❤️</IonBadge>
                      )}
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  );
}
