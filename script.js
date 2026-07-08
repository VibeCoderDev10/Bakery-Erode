lucide.createIcons();

const courseData = {
    puffs: {
        title: "Puffs & Kharis",
        img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
        list: ["Puffs Sheet Making", "Egg Puffs", "Veg Puffs", "Sweet Puffs", "Crispy Kharis"]
    },
    cookies: {
        title: "Cookies & Biscuits",
        img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600",
        list: [
            "Cookies (Eggless)", 
            "Horlicks Cookies", 
            "Boost Cookies", 
            "Custard Cookies", 
            "Coconut Cookies", 
            "Flavoured Cookies", 
            "Chocolate Cookies", 
            "Peanut Cookies", 
            "Butterscotch Cookies", 
            "Coin Biscuit (Egg)"
        ]
    },
    bread: {
        title: "Bread & Bun",
        img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600",
        list: ["White Bread", "Wheat Bread", "Milk Bun", "Pav Bun", "Stuffed Buns", "Dinner Rolls"]
    },
    cakes: {
        title: "Cakes & Cupcakes",
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600",
        list: [
            "<b>Tea Cakes:</b>",
            "Tea Cakes (Egg)", "Tutty Fruity / Butter Tea Cakes", "Chocolate Tea Cakes", "Fruits & Nuts Cake", "Carrot & Dates Cake", "Banana Cake", "Plum Cake",
            "<br><b>Sponge Cakes:</b>",
            "Sponge Cake (Egg)", "Vanilla Sponge Cake", "Chocolate Sponge Cake", "Red Velvet Sponge Cake", "Sponge Cake (Eggless)", "Vanilla Sponge", "Chocolate Sponge", "Red Velvet Sponge",
            "<br><b>Ice Cakes (Whipping Cream):</b>",
            "Black Forest Cake", "White Forest Cake", "Red Velvet Cake", "Chocolate Truffle", "Butterscotch Cake", "Milky Nut Cake", "Pineapple Cake", "Strawberry Cake", "Blueberry Cake", "Two Tier Cake",
            "<br><b>Shapes & Specialized:</b>",
            "Round, Square, Heart, Barbie Shapes", "Barbie Doll Cake", "Cupcakes (Butter Cream Frosting)"
        ]
    },
    brownies: {
        title: "Brownies",
        img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
        list: ["Fudge Brownie (Egg)", "Chocolate Brownie", "Healthy Ragi Brownie", "Double Chocolate Brownie"]
    }
};

function openModal(key) {
    const data = courseData[key];
    document.getElementById('modalTitle').innerText = data.title;
    document.getElementById('modalImg').src = data.img;
    document.getElementById('modalList').innerHTML = data.list.map(item =>
        item.includes('<b>') ? `<li class="mt-4">${item}</li>` : `<li class="flex items-center gap-2"><span style="color:var(--soft-brown);font-size:1rem">•</span>${item}</li>`
    ).join('');
    document.getElementById('courseModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

function closeModal() {
    document.getElementById('courseModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
