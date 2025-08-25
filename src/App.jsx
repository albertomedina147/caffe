import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonRouterOutlet,
  setupIonicReact,
  IonAvatar,
  IonToggle
} from '@ionic/react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { home, addCircle, list, mail, star, chevronDown, chevronUp } from 'ionicons/icons';

/* Core CSS required for Ionic components */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Dark Mode */
import '@ionic/react/css/palettes/dark.system.css';

import Tabs from './pages/Tabs';
import Contacto from './pages/Contacto';
import AgregarLugar from './pages/AgregarLugar';
import ListaLugares from './pages/ListaLugares';

setupIonicReact();

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productosDesplegable, setProductosDesplegable] = useState(false);
  const [promocionesDesplegable, setPromocionesDesplegable] = useState(false);

  useEffect(() => {
    const productosGuardados = localStorage.getItem('productos');
    if (productosGuardados) setProductos(JSON.parse(productosGuardados));
  }, []);

  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos));
  }, [productos]);

  const agregarProducto = (nuevo) => setProductos([...productos, nuevo]);
  const eliminarProducto = (index) => setProductos(productos.filter((_, i) => i !== index));

  const menuStyle = {
    background: 'linear-gradient(160deg, #fceabb, #f8b500)',
    color: '#3e2723',
    height: '100%',
    padding: '0 10px'
  };

  const headerStyle = {
    background: '#6f2f1b',
    color: '#fff',
    textAlign: 'center'
  };

  const itemStyle = {
    borderRadius: '10px',
    margin: '5px 0',
    boxShadow: '0 3px 10px rgba(0,0,0,0.2)'
  };

  const subItemStyle = {
    marginLeft: '15px',
    borderRadius: '8px',
    margin: '3px 0',
    background: 'rgba(255,255,255,0.2)'
  };

  return (
    <IonApp>
      <IonSplitPane contentId="main-content">
        <IonMenu contentId="main-content" style={menuStyle}>
          <IonHeader>
            <IonToolbar style={headerStyle}>
              <IonTitle>Cafetería Amor </IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem routerLink="/tabs/bienvenida" routerDirection="none" style={itemStyle}>
                <IonIcon icon={home} slot="start" />
                <IonLabel>Inicio</IonLabel>
              </IonItem>

              <IonItem routerLink="/contacto" routerDirection="none" style={itemStyle}>
                <IonIcon icon={mail} slot="start" />
                <IonLabel>Contacto</IonLabel>
              </IonItem>

              {/* Menú desplegable Productos */}
              <IonItem button onClick={() => setProductosDesplegable(!productosDesplegable)} style={itemStyle}>
                <IonIcon icon={list} slot="start" />
                <IonLabel>Productos</IonLabel>
                <IonIcon slot="end" icon={productosDesplegable ? chevronUp : chevronDown} />
              </IonItem>
              {productosDesplegable && (
                <>
                  <IonItem routerLink="/agregar" routerDirection="none" style={subItemStyle}>
                    <IonLabel>Agregar Producto</IonLabel>
                  </IonItem>
                  <IonItem routerLink="/lista" routerDirection="none" style={subItemStyle}>
                    <IonLabel>Lista de Productos</IonLabel>
                  </IonItem>
                </>
              )}

              {/* Menú desplegable Promociones */}
              <IonItem button onClick={() => setPromocionesDesplegable(!promocionesDesplegable)} style={itemStyle}>
                <IonIcon icon={star} slot="start" />
                <IonLabel>Promociones</IonLabel>
                <IonIcon slot="end" icon={promocionesDesplegable ? chevronUp : chevronDown} />
              </IonItem>
              {promocionesDesplegable && (
                <>
                  <IonItem routerLink="/tabs/bienvenida" routerDirection="none" style={subItemStyle}>
                    <IonLabel>Ofertas Especiales</IonLabel>
                  </IonItem>
                  <IonItem routerLink="/tabs/bienvenida" routerDirection="none" style={subItemStyle}>
                    <IonLabel>Combo Café + Postre</IonLabel>
                  </IonItem>
                </>
              )}
            </IonList>

            {/* Avatar/logo */}
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <IonAvatar style={{ width: '100px', height: '100px', margin: 'auto' }}>
                <img src="/cafeteria.webp" alt="Logo Cafetería" />
              </IonAvatar>
              <p style={{ marginTop: '10px', color: '#3e2723', fontWeight: 'bold' }}>¡Disfruta tu café! ☕❤️</p>
            </div>
          </IonContent>
        </IonMenu>

        <IonRouterOutlet id="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/tabs/bienvenida" />} />
            <Route path="/tabs/*" element={<Tabs />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/agregar" element={<AgregarLugar onAdd={agregarProducto} />} />
            <Route path="/lista" element={<ListaLugares lugares={productos} onDelete={eliminarProducto} />} />
            <Route path="*" element={<Navigate to="/tabs/bienvenida" />} />
          </Routes>
        </IonRouterOutlet>
      </IonSplitPane>
    </IonApp>
  );
}
