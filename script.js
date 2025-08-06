const bundleButtons = document.querySelectorAll('.add-to-bundle');
const selectedProductsContainer = document.querySelector('.selected-products');
const subtotalEl = document.getElementById('subtotal');
const discountEl = document.getElementById('discount');
const bundleBtn = document.getElementById('bundle-btn');
const progressBar = document.querySelector('.progress-bar');
const progressText = document.querySelector('.progress-text');

let selectedProducts = [];

function getPriceFromText(priceText) {
    return parseFloat(priceText.replace('$', ''));
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function updateSidebar() {
    selectedProductsContainer.innerHTML = '';

    selectedProducts.forEach(product => {
        const div = document.createElement('div');
        div.classList.add('selected-item');
        div.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <img src="${product.image}" alt="${product.title}" width="40" height="40" />
                <span>${product.title}</span>
                <strong>${formatPrice(product.price)}</strong>
            </div>
        `;
        selectedProductsContainer.appendChild(div);
    });

    const subtotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);
    const discount = selectedProducts.length >= 3 ? subtotal * 0.3 : 0;
    const finalTotal = subtotal - discount;

    subtotalEl.textContent = formatPrice(finalTotal);
    discountEl.textContent = formatPrice(discount);

    bundleBtn.textContent = 'Add Bundle to Cart';

    const cappedCount = Math.min(selectedProducts.length, 3);
    const progress = (cappedCount / 3) * 100;
    progressBar.style.width = `${progress}%`;

    progressText.textContent = `${cappedCount} of 3 selected`;

    bundleBtn.disabled = selectedProducts.length < 3;
    bundleBtn.classList.toggle('enabled', selectedProducts.length >= 3);
}

bundleButtons.forEach(button => {
    button.addEventListener('click', () => {
        const card = button.parentElement;
        const title = card.querySelector('.product-title').textContent;
        const price = getPriceFromText(card.querySelector('.product-price').textContent);
        const image = card.querySelector('img').src;

        const existing = selectedProducts.find(p => p.title === title);

        if (existing) {
            selectedProducts = selectedProducts.filter(p => p.title !== title);
            button.textContent = 'Add to Bundle';
            button.setAttribute('aria-pressed', 'false');
        } else {
            if (selectedProducts.length < 6) {
                selectedProducts.push({ title, price, image });
                button.textContent = 'Added ✓';
                button.setAttribute('aria-pressed', 'true');
            }
        }

        updateSidebar();
    });
});

bundleBtn.addEventListener('click', () => {
    if (selectedProducts.length >= 3) {
        console.log('Selected bundle:', selectedProducts);

        bundleBtn.innerHTML = `Added to Cart <span style="color: green; font-weight: bold;">✓</span>`;
        bundleBtn.disabled = true;

        setTimeout(() => {
            bundleBtn.textContent = 'Add Bundle to Cart';
            bundleBtn.disabled = selectedProducts.length < 3;
            updateSidebar();
        }, 3000);
    }
});
