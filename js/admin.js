document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('productList');
    const btnAdd = document.getElementById('btnAddProduct');
    const footerText = document.getElementById('footerText');
    const btnSaveFooter = document.getElementById('btnSaveFooter');
    const emptyMessage = document.getElementById('emptyMessage');
  
    // Productos en memoria (sin almacenamiento local)
    let products = [];
  
    // Renderizar productos
    function renderProducts(list) {
      productList.innerHTML = '';
      
      if (list.length === 0) {
        emptyMessage.style.display = 'block';
        return;
      }
      
      emptyMessage.style.display = 'none';
      
      list.forEach((p, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
          <div class="product-info">
            <span class="product-name">${p.name}</span>
            <span class="product-price">$${p.price.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
          </div>
          <div class="product-actions">
            <button class="edit" onclick="editProduct(${index})">
              <i class="bi bi-pencil"></i> Editar
            </button>
            <button class="delete" onclick="deleteProduct(${index})">
              <i class="bi bi-trash"></i> Eliminar
            </button>
          </div>
        `;
        productList.appendChild(li);
      });
    }
  
    // Agregar producto
    btnAdd.addEventListener('click', () => {
      const name = prompt('Nombre del producto:');
      if (!name) return;
      
      const priceInput = prompt('Precio:');
      const price = parseFloat(priceInput);
      if (isNaN(price) || price <= 0) {
        alert('Por favor, ingresa un precio válido.');
        return;
      }
      
      const image = prompt('URL de la imagen:') || '';
      const description = prompt('Descripción (opcional):') || '';
      const category = prompt('Categoría (cafe, tes, bebidas-frias, desayuno, almuerzo, postres, promos):') || 'otros';
      
      products.push({ 
        name, 
        price, 
        image, 
        description, 
        ingredients: [], 
        category 
      });
      
      renderProducts(products);
      
      // Mostrar notificación de éxito
      showNotification('Producto agregado con éxito!', 'success');
    });
  
    // Guardar footer
    btnSaveFooter.addEventListener('click', () => {
      const text = footerText.value.trim();
      if (text) {
        showNotification('Texto del footer actualizado (no se guarda en el navegador).', 'success');
      } else {
        showNotification('Por favor, ingresa un texto para el footer.', 'warning');
      }
    });
  
    // Editar producto
    window.editProduct = function(index) {
      const product = products[index];
      if (!product) return;
      
      const name = prompt('Nombre del producto:', product.name);
      if (!name) return;
      
      const priceInput = prompt('Precio:', product.price);
      const price = parseFloat(priceInput);
      if (isNaN(price) || price <= 0) {
        alert('Por favor, ingresa un precio válido.');
        return;
      }
      
      const image = prompt('URL de la imagen:', product.image) || '';
      const description = prompt('Descripción:', product.description) || '';
      const category = prompt('Categoría:', product.category) || 'otros';
      
      products[index] = { 
        name, 
        price, 
        image, 
        description, 
        ingredients: product.ingredients, 
        category 
      };
      
      renderProducts(products);
      showNotification('Producto actualizado con éxito!', 'success');
    };
  
    // Eliminar producto
    window.deleteProduct = function(index) {
      const product = products[index];
      if (!product) return;
      
      if (confirm(`¿Estás seguro de eliminar "${product.name}"?`)) {
        products.splice(index, 1);
        renderProducts(products);
        showNotification('Producto eliminado.', 'info');
      }
    };
  
    // Mostrar notificación
    function showNotification(message, type = 'info') {
      // Crear elemento de notificación
      const notification = document.createElement('div');
      notification.className = `admin-notification admin-notification-${type}`;
      notification.textContent = message;
      
      // Estilos para la notificación
      notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 600;
      `;
      
      document.body.appendChild(notification);
      
      // Remover después de 3 segundos
      setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }, 3000);
    }
  
    // Agregar animaciones CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  
    // Inicializar renderizado
    renderProducts(products);
  });
  