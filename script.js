// Produtos fictícios para demonstração. Substitua affiliateUrl pelos seus links afiliados.
const categories = [
  { name: "Eletrônicos", icon: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=160&q=80" },
  { name: "Celulares e Acessórios", icon: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=160&q=80" },
  { name: "Informática", icon: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=160&q=80" },
  { name: "Casa e Decoração", icon: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=160&q=80" },
  { name: "Cozinha e Utensílios", icon: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=160&q=80" },
  { name: "Eletrodomésticos", icon: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=160&q=80" },
  { name: "Moda Feminina", icon: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=160&q=80" },
  { name: "Moda Masculina", icon: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=160&q=80" },
  { name: "Beleza e Cuidados Pessoais", icon: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=160&q=80" },
  { name: "Saúde e Bem-estar", icon: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=160&q=80" },
  { name: "Esportes e Fitness", icon: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=160&q=80" },
  { name: "Ferramentas e Construção", icon: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=160&q=80" },
  { name: "Automotivo", icon: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=160&q=80" },
  { name: "Brinquedos e Jogos", icon: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=160&q=80" },
  { name: "Bebês e Crianças", icon: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=160&q=80" },
  { name: "Pet Shop", icon: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=160&q=80" },
  { name: "Papelaria e Escritório", icon: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=160&q=80" },
  { name: "Jardim e Lazer", icon: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=160&q=80" },
  { name: "Acessórios e Utilidades", icon: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=160&q=80" },
  { name: "Ofertas e Promoções", icon: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=160&q=80" }
];

// LINKS DE AFILIADO: edite a propriedade "affiliateUrl" de cada produto abaixo.
// Cada produto deve manter seu próprio link; os links ficam ativos em todas as vitrines,
// resultados de pesquisa e páginas de categoria.
const products = [
  { id:1, name:"Fone Bluetooth 5.3 Original Cancelamento de Ruído + Bateria 30h À Prova D’Água", category:"Celulares e Acessórios", price:108.90, originalPrice:189.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-81z1k-mea5ozicdp1d2c@resize_w900_nl.webp", affiliateUrl:"https://s.shopee.com.br/2BHVvVTWqm", sections:["featured","offers","bestsellers","achadinhos"] },
  { id:2, name:" Smartphone 12GB+512GB ram,Câmera 108MP", category:"Celulares e Acessórios", price:1379.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820lv-mncpm69xsyrm00.webp", affiliateUrl:"https://s.shopee.com.br/5VXxvEpZhl", sections:["featured","achadinhos"] },
  { id:3, name:"Monitor Gamer LED IPS 27", category:"Informática", price:629.90, originalPrice:819.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820lv-mu3idriia4n7ea.webp", affiliateUrl:"https://s.shopee.com.br/6fjvIZeaXt", sections:["featured","bestsellers","new"] },
  { id:4, name:"Carregador Portátil Mini Power Bank 10000mAh Com 02 Saídas Tipo-C / Lightning", category:"Celulares e Acessórios", price:30.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf41ipxjrwg70d.webp", affiliateUrl:"https://s.shopee.com.br/4qIH8Ttjd9", sections:["featured","new","achadinhos"] },
  { id:5, name:"Bola de Futsal Topper Ultra Salão Colagem Dupla Oficial", category:"Esportes e Fitness", price:74.90, originalPrice:99.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820mc-mwsxs53gt2wyc5.webp", affiliateUrl:"https://s.shopee.com.br/4LMOXpbZVk", sections:["offers","bestsellers","achadinhos"] },
  { id:6, name:"Cafeteira elétrica Oster compacta inox 600w", category:"Eletrodomésticos", price:159.90, originalPrice:199.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/sg-11134201-22120-sifoangjorkv23@resize_w900_nl.webp", affiliateUrl:"https://s.shopee.com.br/1gLFNPzw14", sections:["featured","offers","bestsellers"] },
  { id:7, name:"Bolsa feminina de mão luxo com alça...", category:"Moda Feminina", price:94.90, originalPrice:159.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-7r98o-lz8244xpkxlx43.webp", affiliateUrl:"https://s.shopee.com.br/5VXxwssVSG", sections:["featured","offers","new"] },
  { id:8, name:"Relógio inteligente smartwatch masculino", category:"Eletrônicos", price:99.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-7r98o-lqjiibci162r12.webp", affiliateUrl:"https://s.shopee.com.br/5frO9W5itT", sections:["bestsellers","new","achadinhos"] },
  { id:9, name:"Kit Pele de Porcelana para Peles Sensíveis e Gota de Colágeno Kokeshi ", category:"Beleza e Cuidados Pessoais", price:54.90, originalPrice:79.90, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/br-11134207-820lg-mu3t92b24oozc8@resize_w900_nl.webp", affiliateUrl:"https://s.shopee.com.br/9pgx7U3luE", sections:["offers","new","achadinhos"] },
  { id:10, name:"Câmera De Ação De Bolso 4K WiFi Vlog Recorder Com Tela Giratória", category:"Eletrônicos", price:114.90, originalPrice:null, marketplace:"Shopee", image:"https://down-br.img.susercontent.com/file/cn-11134207-820l4-mrznqnljlzwla3.webp", affiliateUrl:"https://s.shopee.com.br/2qXCnQoAE9", sections:["featured","bestsellers","achadinhos"] },
  { id:11, name:"Queijeira Com Tampa Mesa Posta 18cm Em Acrílico Transparente", category:"Cozinha e Utensílios", price:36.90, originalPrice:59.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_621620-MLA112596376073_062026-F.webp", affiliateUrl:"https://meli.la/1M9dRj6", sections:["offers","bestsellers","new"] },
  { id:12, name:"Chaleira Elétrica 1,8l 1000w Inox Aquecimento ", category:"Cozinha e Utensílios", price:35.90, originalPrice:67.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_Q_NP_744557-MLA120623971839_112026-F.webp", affiliateUrl:"https://meli.la/2bFW5ym", sections:["featured","offers","bestsellers"] },
  { id:13, name:"Kit 6 Taças Diamond 375ml + 1 Jarra Diamante 1,2l Vidro Água", category:"Cozinha e Utensílios", price:77.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_Q_NP_763543-MLB117875336443_092026-B-kit-6-tacas-diamond-375ml-1-jarra-diamante-12l-vidro-agua.webp", affiliateUrl:"https://meli.la/2HmsWxz", sections:["featured","achadinhos","new"] },
  { id:14, name:"Kit 6 Caixas Organizadoras Cesto Tampa Multiuso 2l 6l 16l", category:"Acessórios e Utilidades", price:69.90, originalPrice:84.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_867368-MLB116775273157_082026-F-kit-6-caixas-organizadoras-cesto-tampa-multiuso-2l-6l-16l.webp", affiliateUrl:"https://meli.la/1Neja1S", sections:["offers","new","achadinhos"] },
  { id:15, name:"KIT Carregador Cabo E Fonte Tipo C Lightning ", category:"Celulares e Acessórios", price:59.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820li-mvbxuesz3s3k30.webp", affiliateUrl:"https://s.shopee.com.br/9V46mcyuou", sections:["featured","bestsellers","new"] },
  { id:16, name:"Caixa Caixinha De Som Bluetooth Potente", category:"Ofertas e Promoções", price:62.90, originalPrice:99.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820m9-mm9qmldg6rcw4b.webp", affiliateUrl:"https://s.shopee.com.br/9V46mqy0H2", sections:["offers","bestsellers","achadinhos"] },
  { id:17, name:"Creatina Monohidratada Pura 300g", category:"Saúde e Bem-estar", price:39.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820l8-ms0du9lcw8p1d3.webp", affiliateUrl:"https://s.shopee.com.br/5VXy1tPXEP", sections:["featured","new","achadinhos"] },
  { id:18, name:"Air Fryer Fritadeira Elétrica Digital Extream 4,3L", category:"Cozinha e Utensílios", price:332.90, originalPrice:389.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mid7bqa04jk1a0.webp", affiliateUrl:"https://s.shopee.com.br/8AYjD29Sfk", sections:["offers","bestsellers","new"] },
  { id:19, name:"Tênis de Corrida Ultraleves Profissionais", category:"Esportes e Fitness", price:82.90, originalPrice:119.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8259r-mrw7mkckgu0xad.webp", affiliateUrl:"https://s.shopee.com.br/4qIHF5HZQp", sections:["featured","offers","achadinhos"] },
  { id:20, name:"Bola Futebol de Campo Dualt", category:"Esportes e Fitness", price:59.90, originalPrice:89.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8259s-mqm8sh90mrd921.webp", affiliateUrl:"https://s.shopee.com.br/30qd3vJR5E", sections:["offers","bestsellers","new","achadinhos"] },
  { id:21, name:"Samsung Galaxy S22 Ultra 5G 8 Ram G256GB", category:"Celulares e Acessórios", price:1198.99, originalPrice:1799.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhi6kvtlvbb657.webp", affiliateUrl:"https://s.shopee.com.br/70Mlpcqmgt", sections:["featured"] },
  { id:22, name:"Copo Térmico Grande 1200ML Com Alça", category:"Cozinha e Utensílios", price:49.90, originalPrice:69.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m9fx32anh92x9e.webp", affiliateUrl:"https://s.shopee.com.br/LprtZbN35", sections:["featured","offers"] },
  { id:23, name:"Máquina De Café Automática Cafeteira Espresso ", category:"Eletrodomésticos", price:389.90, originalPrice:449.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mcrsqihfnz1u7f.webp", affiliateUrl:"https://s.shopee.com.br/3g6JrzmcXb", sections:["featured","bestsellers"] },
  { id:24, name:"Computador Gamer I5 8gb Ssd 240gb + Wifi + GT 210 Nvidia", category:"Informática", price:1499.90, originalPrice:1999.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m3y0v994pvso75.webp", affiliateUrl:"https://s.shopee.com.br/3qPk4VgK2L", sections:["featured","new"] },
  { id:25, name:"Kit 20 Potes Herméticos 2,3litros 1,1litro 480ml", category:"Cozinha e Utensílios", price:233.90, originalPrice:259.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ld-mp8722qtssg1d3.webp", affiliateUrl:"https://s.shopee.com.br/2LawHw405S", sections:["bestsellers","achadinhos"] },
  { id:26, name:"Suporte Para Notebook Base Ajustável Led Refrigerada", category:"Informática", price:49.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m5w2jw5i82h107.webp", affiliateUrl:"https://s.shopee.com.br/20y5tVR9hm", sections:["featured","new"] },
  { id:27, name:"Lavadora De Alta Pressão Vonder C/ Rodas", category:"Eletrodomésticos", price:379.90, originalPrice:499.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m86573g91ngx80.webp", affiliateUrl:"https://s.shopee.com.br/W9I6zI4lJ", sections:["bestsellers","achadinhos"] },
  { id:28, name:"PARAFUSADEIRA E FURADEIRA A BATERIA PF21B2 21V", category:"Ferramentas e Construção", price:99.90, originalPrice:189.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/sg-11134201-824ij-mefom612h69td4.webp", affiliateUrl:"https://s.shopee.com.br/6VQVGGORRb", sections:["featured","bestsellers"] },
  { id:29, name:"Inova caixa de som bluetooth tws Luz RGB", category:"Eletrônicos", price:199.90, originalPrice:279.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-7r98o-md18ytp2loaa9c.webp", affiliateUrl:"https://s.shopee.com.br/2LawIknO0I", sections:["new","achadinhos"] },
  { id:30, name:"Espelho Grande Orgânico de Corpo Inteiro com Led", category:"Beleza e Cuidados Pessoais", price:299.90, originalPrice:339.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81z1k-mfy2qheuud516e.webp", affiliateUrl:"https://s.shopee.com.br/30qd69Y1AG", sections:["featured","new"] },
  { id:31, name:"Kit 3 Calcinha Fio Dental Renda Pingente Pimenta Microfibra ", category:"Moda Feminina", price:25.90, originalPrice:28.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-81ztc-mj7dp9rig9vlc8.webp", affiliateUrl:"https://s.shopee.com.br/2LawLtsgzZ", sections:["featured","bestsellers"] },
  { id:32, name:"Conjunto Cortador De Legumes", category:"Cozinha e Utensílios", price:45.90, originalPrice:89.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-7r98o-mau0bpvh8nm79c.webp", affiliateUrl:"https://s.shopee.com.br/6q3LiPidHH", sections:["featured","achadinhos"] },
  { id:33, name:"Bicicleta Aro 29 GT Sprint MX7 24V", category:"Esportes e Fitness", price:799.90, originalPrice:979.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-81z1k-me910y70d7nmf6.webp", affiliateUrl:"https://s.shopee.com.br/5VXy895GO9", sections:["featured","new"] },
  { id:34, name:"Kit 5 Perfumes Masculinos 100ml", category:"Beleza e Cuidados Pessoais", price:129.90, originalPrice:299.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-820lb-mppt57q4o3k078.webp", affiliateUrl:"https://s.shopee.com.br/4fyr8mha6d", sections:["featured","bestsellers"] },
  { id:35, name:"Calça Cargo Feminina Wide Leg Cintura Alta", category:"Moda Feminina", price:55.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_865776-MLB123045680909_122026-F-calca-cargo-feminina-wide-leg-cintura-alta-jeans-stillger.webp", affiliateUrl:"https://meli.la/12KnFwf", sections:["featured","achadinhos"] },
  { id:36, name:"Vestido De Alfaiataria Feminino Curto Elegante", category:"Moda Feminina", price:54.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_962638-MLB124369650743_122026-F-vestido-de-alfaiataria-feminino-curto-elegante-sem-mangas.webp", affiliateUrl:"https://meli.la/1hRJ2wg", sections:["featured","new"] },
  { id:37, name:"Kit 3 Shorts Alfaiataria Feminino Moda Luxo", category:"Moda Feminina", price:74.90, originalPrice:129.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_753025-MLB108657959810_032026-F-kit-3-shorts-alfaiataria-feminino-moda-luxo-com-cinto-brinde.webp", affiliateUrl:"https://meli.la/1e1w5h4", sections:["bestsellers","achadinhos"] },
  { id:38, name:"Kit 3 T-shirts Oversized Colorful", category:"Moda Feminina", price:129.90, originalPrice:179.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_954911-MLB110950081947_042026-F-kit-3-t-shirts-oversized-colorful-algodao-clea-store.webp", affiliateUrl:"https://meli.la/12KrQLm", sections:["featured","new"] },
  { id:39, name:"Calça Pantalona De Linho Com Cinto Fake", category:"Moda Feminina", price:45.90, originalPrice:69.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-820lo-mmnkmlovsk5j27.webp", affiliateUrl:"https://s.shopee.com.br/7KzcMhXAUc", sections:["featured","bestsellers"] },
  { id:40, name:"Sutiã Push De Espessura Elevador De Peito Adesivo", category:"Moda Feminina", price:22.90, originalPrice:29.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/sg-11134201-825zv-mjfq1wfnkm4ia7.webp", affiliateUrl:"https://s.shopee.com.br/2VuMc1bRrN", sections:["featured","bestsellers"] },
  { id:41, name:"The Perfect Top Insider", category:"Moda Feminina", price:169.90, originalPrice:199.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/sg-11134201-824j3-mfo1d0tts1l4ea.webp", affiliateUrl:"https://s.shopee.com.br/2LawPqlyvQ", sections:["bestsellers","achadinhos"] },
  { id:42, name:"Calça Jeans Feminina Wide Leg", category:"Moda Feminina", price:69.90, originalPrice:89.90, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-7r98o-m7tz7imdb29uf2.webp", affiliateUrl:"https://s.shopee.com.br/2VuMcMXMhm", sections:["featured","new"] },
  { id:43, name:"BLUSA PLUS SIZE FEMININA SOCIAL DISCRETA MODA MODERNA", category:"Moda Feminina", price:38.90, originalPrice:64.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81ztc-mkeh9v644vepce.webp", affiliateUrl:"https://s.shopee.com.br/1W1pyHa2lZ", sections:["achadinhos","new"] },
  { id:44, name:"Biquíni Feminino Cortininha com Amarração e Tassel Estampado Fio Dental", category:"Moda Feminina", price:34.90, originalPrice:49.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820l9-mvqwmty73jeo67.webp", affiliateUrl:"https://s.shopee.com.br/3qPklByCvW", sections:["bestsellers","achadinhos"] },
  { id:45, name:"Casaco Teddy Estrelado - Casaco Feminino Em Tecido Peluciado", category:"Moda Feminina", price:79.90, originalPrice:109.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mbhba8yofnxe4f.webp", affiliateUrl:"https://s.shopee.com.br/2LawyZVU6N", sections:["featured","bestsellers"] },
  { id:46, name:"Blusa Feminina Borboleta Glorious Minimalista Casual ", category:"Moda Feminina", price:22.90, originalPrice:37.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m8i5nab18eepce.webp", affiliateUrl:"https://s.shopee.com.br/6L75k38y8n", sections:["featured","achadinhos"] },
  { id:47, name:"Tênis Feminino Casual Retrô Conforto", category:"Moda Feminina", price:69.90, originalPrice:129.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_958803-MLB116894819540_092026-F-tenis-feminino-casual-retro-conforto-academia-branco-preto.webp", affiliateUrl:"https://meli.la/127NgPG", sections:["featured","new"] },
  { id:48, name:"Kit 2 Vestidos Rodado Soltinho Bolso Alcinha Leve", category:"Moda Feminina", price:75.90, originalPrice:85.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_694612-MLB110606148188_052026-F-kit-2-vestidos-rodado-soltinho-bolso-alcinha-leve-moda-lindo.webp", affiliateUrl:"https://meli.la/1Up3ncU", sections:["achadinhos","new"] },
  { id:49, name:"Vestido Feminino Midi Elegante Moda Tendência", category:"Moda Feminina", price:95.90, originalPrice:159.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_878055-MLB121929346991_112026-F-vestido-feminino-midi-elegante-moda-tendencia.webp", affiliateUrl:"https://meli.la/1h6WuEe", sections:["featured","bestsellers"] },
  { id:50, name:"Vestido Longo Feminino Midi Regata Suplex", category:"Moda Feminina", price:69.90, originalPrice:189.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_725812-MLB118511406801_092026-F-vestido-longo-feminino-midi-regata-suplex-moda-casual-verao.webp", affiliateUrl:"https://meli.la/2PDmK5y", sections:["featured","achadinhos"] },
  { id:51, name:"Vestido Decote Transpassado Envelope Manga Curta", category:"Moda Feminina", price:74.90, originalPrice:129.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_803191-MLB107825667345_022026-F-vestido-decote-transpassado-envelope-manga-curta-soltinho.webp", affiliateUrl:"https://meli.la/15WkUjQ", sections:["featured","achadinhos"] },
  { id:52, name:"Kit 3 Camisetas Manga Curta Blusas Femininas Baby Look", category:"Moda Feminina", price:46.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_708747-MLB113776295415_062026-F-kit-3-camisetas-manga-curta-blusas-femininas-baby-look-comfy.webp", affiliateUrl:"https://meli.la/23u8xLB", sections:["featured","achadinhos"] },
  { id:53, name:"Celular Samsung Galaxy A17, 128gb, 4gb Ram - Preto", category:"Eletrônicos", price:920.00, originalPrice:1449.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_868127-MLA118013296557_092026-F.webp", affiliateUrl:"https://meli.la/2sp9CPM", sections:[] },
  { id:54, name:"Celular Samsung Galaxy S26 FE 128GB, 8GB RAM Tela 6,7 - Grafite", category:"Eletrônicos", price:3499.90, originalPrice:5499.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_778540-MLA117213952535_092026-F.webp", affiliateUrl:"https://meli.la/1R5t8tb", sections:[] },
  { id:55, name:"Celular Samsung Galaxy Z Fold8 Ultra 512gb, 12gb Ram; 8.0 - Preto", category:"Eletrônicos", price:14579.90, originalPrice:16199.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_802258-MLA113941637906_072026-F.webp", affiliateUrl:"https://meli.la/1CY7U1E", sections:[] },
  { id:56, name:"Celular Samsung Galaxy A17 Com Ia, 256gb, 8gb Ram, Câm De 50mp", category:"Eletrônicos", price:1319.90, originalPrice:1987.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_889169-MLA96868779849_102025-F.webp", affiliateUrl:"https://meli.la/1nXi6NW", sections:[] },
  { id:57, name:"Smartwatch Samsung Galaxy Watch9 44mm Bluetooth com GPS", category:"Eletrônicos", price:1659.90, originalPrice:2999.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_959337-MLA115721542527_082026-F.webp", affiliateUrl:"https://meli.la/2ws78mU", sections:[] },
  { id:58, name:"Galaxy Watch9 40mm Creme", category:"Eletrônicos", price:1549.90, originalPrice:2999.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_924196-MLA114323269692_082026-F.webp", affiliateUrl:"https://meli.la/2atmwrX", sections:[] },
  { id:59, name:"Samsung Smart TV 50 Mini LED 4K M75H 26/2027", category:"Eletrônicos", price:2509.90, originalPrice:3799.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_979950-MLA117541235129_092026-F.webp", affiliateUrl:"https://meli.la/1qbAumP", sections:[] },
  { id:60, name:"Babá Eletrônica Monitor 2.4 Sem Fio Zoom Baby On Maxi Baby", category:"Bebês e Crianças", price:212.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_817794-MLA100164895436_122025-F.webp", affiliateUrl:"https://meli.la/2571iQa", sections:[] },
  { id:61, name:"Minigame Infantil Portátil - Patrulha Canina Colorido", category:"Bebês e Crianças", price:75.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_773736-MLA108913242870_032026-F.webp", affiliateUrl:"https://meli.la/26ugTtD", sections:[] },
  { id:62, name:"Creatina Monohidratada 1kg 100% Pura - Dark Lab", category:"Saúde e Bem-estar", price:68.90, originalPrice:159.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_603981-MLA115262802698_082026-F.webp", affiliateUrl:"https://meli.la/1ufULwe", sections:[] },
  { id:63, name:"Creatina Dark Lab Premium Pure em pó Sem sabor x 500g", category:"Saúde e Bem-estar", price:49.90, originalPrice:99.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_734286-MLA115263082370_082026-F.webp", affiliateUrl:"https://meli.la/1p2DmHv", sections:[] },
  { id:64, name:"Creatina 300g Monohidratada Dark Lab Refil Sem Sabor", category:"Saúde e Bem-estar", price:37.90, originalPrice:78.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_719630-MLA117667254225_092026-F.webp", affiliateUrl:"https://meli.la/2GksfFi", sections:[] },
  { id:65, name:"Creatina Soldiers Nutrition Em Pó Sem Sabor X 1kg 2 Un", category:"Saúde e Bem-estar", price:129.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_759021-MLB119849586823_102026-F.webp", affiliateUrl:"https://meli.la/2ZaUivE", sections:[] },
  { id:66, name:"Creme Multirreparador Pele Sensível Cicaplast Baume", category:"Beleza e Cuidados Pessoais", price:75.90, originalPrice:109.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_695558-MLA119937437423_102026-F.webp", affiliateUrl:"https://meli.la/2NFVYv4", sections:[] },
  { id:67, name:"Vestido mais vendido tecido confortavel Envio Rápido com Laço casual ", category:"Moda Feminina", price:39.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-820ln-mwrwvo89mg3k7f.webp", affiliateUrl:"https://s.shopee.com.br/6fjwDSO7R3", sections:[] },
  { id:68, name:"Tênis Kappa Pulse Rx Unissex Corrida Conforto", category:"Moda Masculina", price:119.90, originalPrice:229.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_698189-MLB117166353073_092026-F-tnis-kappa-pulse-rx-unissex-corrida-conforto.webp", affiliateUrl:"https://meli.la/1DGtzdw", sections:[] },
  { id:69, name:"Saia Longa Plissada Forrada Rodada Tendencia Moda Premium Evangelica", category:"Moda Feminina", price:25.60, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820mf-moe49a7qy51jfc.webp", affiliateUrl:"https://s.shopee.com.br/40jB324gu7", sections:[] },
  { id:70, name:"Camiseta/Blusa feminina moda fashion tecido duna com elástico ", category:"Moda Feminina", price:36.58, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mcmm114w01dt6a.webp", affiliateUrl:"https://s.shopee.com.br/A00OCAA5QW", sections:[] },
  { id:71, name:"Kit Cobre Leito Colcha Casal 3 Peças Boutis Dupla Face Porta Travesseiro ", category:"Casa e Decoração", price:97.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_696588-MLA107448450169_022026-F.webp", affiliateUrl:"https://meli.la/2C8yNbX", sections:[] },
  { id:72, name:"Kit 6 Cuecas Boxer Lupo Poliamida Sem Costura Box Microfibra", category:"Moda Masculina", price:131.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_797944-MLB82978249605_032025-F-kit-6-cuecas-boxer-lupo-poliamida-sem-costura-box-microfibra.webp", affiliateUrl:"https://meli.la/2r4Qsek", sections:[] },
  { id:73, name:"Kit Cobre Leito Colcha King 3 Peças Boutis Lisas Dupla Face Porta Travesseiro", category:"Casa e Decoração", price:78.90, originalPrice:187.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_841559-MLA107443050739_022026-F.webp", affiliateUrl:"https://meli.la/1JpL2P8", sections:[] },
  { id:74, name:"Short Masculino Bermuda Praia 2 Bolsos Zíper Secagem Rápida", category:"Moda Masculina", price:29.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_913708-MLB79953362788_102024-F-short-masculino-bermuda-praia-2-bolsos-ziper-secagem-rapida.webp", affiliateUrl:"https://meli.la/1EYkbZT", sections:[] },
  { id:75, name:"Tênis Casual Kappa Zenit Masculino Unissex Conforto", category:"Moda Masculina", price:109.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_974922-MLB118087970434_102026-F-tnis-casual-kappa-zenit-masculino-unissex-conforto.webp", affiliateUrl:"https://meli.la/1q9Mfuh", sections:[] },
  { id:76, name:"Camisa Social Masculina Manga Longa", category:"Moda Masculina", price:69.90, originalPrice:89.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_959848-MLB115653979317_082026-F-camisa-social-masculina-manga-longa.webp", affiliateUrl:"https://meli.la/33Lr8gu", sections:[] },
  { id:77, name:"Kit 02 Bermudas Masculina Classic Fit Moda Fitness", category:"Moda Masculina", price:194.90, originalPrice:299.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_842115-MLB119554344912_112026-F-kit-02-bermudas-masculina-classic-fit-moda-fitness-e-casual.webp", affiliateUrl:"https://meli.la/1xxUQsq", sections:[] },
  { id:78, name:"Calça Legging Yoga Flare Wide Leg de treino básica empina bumbum", category:"Moda Feminina", price:68.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820mc-mrugc84p8q9yd3.webp", affiliateUrl:"https://s.shopee.com.br/Lpshvhi3A", sections:[] },
  { id:79, name:"Camiseta Oversized Plus Size 100% Algodão Lisa Streetwear", category:"Moda Masculina", price:45.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_903539-MLB114330251977_072026-F-camiseta-oversized-plus-size-100-algodo-lisa-streetwear.webp", affiliateUrl:"https://meli.la/2NQKSE2", sections:[] },
  { id:80, name:"Kit Tela Monitor Lcd 4,3 + Câmera De Ré Automotiva", category:"Eletrônicos", price:143.90, originalPrice:179.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_729729-MLA114824007042_082026-F.webp", affiliateUrl:"https://meli.la/1CYdJ6d", sections:[] },
  { id:81, name:"Protetor Eletrônico 500VA MM Para PC Gamer", category:"Eletrônicos", price:115.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_758487-MLA96111469367_102025-F.webp", affiliateUrl:"https://meli.la/2zAsoAu", sections:[] },
  { id:82, name:"Smartphone OPPO Reno 16 5G, 256GB, 8GB RAM Física, 16GB RAM Virtual, Bateria 6000 mAh", category:"Celulares e Acessórios", price:4464.00, originalPrice:5899.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_972552-MLA114324872016_082026-F.webp", affiliateUrl:"https://meli.la/1Jmew4u", sections:[] },
  { id:83, name:"Smartphone OPPO A6t 5g 256gb, 8GB RAM Física e 16GB RAM", category:"Celulares e Acessórios", price:1661.00, originalPrice:1899.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_601761-MLA108437886641_032026-F.webp", affiliateUrl:"https://meli.la/1zPjFdX", sections:[] },
  { id:84, name:"Tela Compatível A06 4G e A065 Top + Brinde / Frontal Display Lcd", category:"Celulares e Acessórios", price:63.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_992625-MLA116255101372_092026-F.webp", affiliateUrl:"https://meli.la/212sSt3", sections:[] },
  { id:85, name:"Tela Compatível Moto G05 Moto G15 Moto G15 Power Moto E15", category:"Celulares e Acessórios", price:64.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_820653-MLA117866994207_092026-F.webp", affiliateUrl:"https://meli.la/1NEstYP", sections:[] },
  { id:86, name:"Mouse Recarregável Bluetooth Wireless Ergonômico Óptico", category:"Informática", price:20.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_698387-MLA112152526650_062026-F.webp", affiliateUrl:"https://meli.la/1ynPFqi", sections:[] },
  { id:87, name:"Impressora Multifuncional Brother DCP-T436W Tanque de Tinta", category:"Informática", price:719.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_966546-MLA99465508236_112025-F.webp", affiliateUrl:"https://meli.la/2s1RSdi", sections:[] },
  { id:88, name:"Notebook Positivo Vision C15M Minitela Celeron 8GB 128GB", category:"Informática", price:2097.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_947636-MLA120612627266_112026-F.webp", affiliateUrl:"https://meli.la/1nV3QrE", sections:[] },
  { id:89, name:"Estátua Decorativa Livro Moderno Enfeite Rack Sala Estante", category:"Casa e Decoração", price:52.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_760231-MLB91189576926_092025-F-estatua-decorativa-livro-moderno-enfeite-rack-sala-estante.webp", affiliateUrl:"https://meli.la/2ASdbUp", sections:[] },
  { id:90, name:"Espelho Para Banheiro Decorativo Redondo 60cm Com Suporte", category:"Casa e Decoração", price:74.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_983454-MLB74180448856_012024-F-espelho-para-banheiro-decorativo-redondo-60cm-com-suporte.webp", affiliateUrl:"https://meli.la/1Yau1sG", sections:[] },
  { id:91, name:"Kit 100 Placas Ripadas Mdf 45x10cm Decoração Painel Sala", category:"Casa e Decoração", price:165.90, originalPrice:212.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_790320-MLB104305978388_012026-F-kit-100-placas-ripadas-mdf-45x10cm-decoraco-painel-sala.webp", affiliateUrl:"https://meli.la/25dkTnb", sections:[] },
  { id:92, name:"Jogo De Panelas Induçao Antiaderente Cerâmica 10 Peças", category:"Cozinha e Utensílios", price:334.90, originalPrice:469.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_759016-MLA97124665410_112025-F.webp", affiliateUrl:"https://meli.la/1cXsz6g", sections:[] },
  { id:93, name:"Tapete De Pia Mágico Escorredor De Louças Alta Absorção 40x50 Antiderrapante", category:"Cozinha e Utensílios", price:24.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_997367-MLA112398368343_052026-F.webp", affiliateUrl:"https://meli.la/1akbJjJ", sections:[] },
  { id:94, name:"Jogo De Panelas Teflon Antiaderente 8 Peças Tampa De Vidro", category:"Cozinha e Utensílios", price:138.60, originalPrice:199.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_702426-MLB108957497515_032026-F-jogo-de-panelas-teflon-antiaderente-8-pecas-tampa-de-vidro.webp", affiliateUrl:"https://meli.la/1Eab6Bc", sections:[] },
  { id:95, name:"Fritadeira Sem Óleo Air Fryer 6L Mondial 1900W ", category:"Eletrodomésticos", price:432.90, originalPrice:619.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_714228-MLA100256238521_122025-F.webp", affiliateUrl:"https://meli.la/2ihy429", sections:[] },
  { id:96, name:"Panela De Pressão Elétrica 6 L Mastersteam Inox Midea Cor Cinza", category:"Eletrodomésticos", price:459.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_762773-MLA99426331270_112025-F.webp", affiliateUrl:"https://meli.la/1TRLw2G", sections:[] },
  { id:97, name:"Liquidificador Turbo Mondial 1100W L-1100 RI", category:"Eletrodomésticos", price:148.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_643579-MLA99970697855_112025-F.webp", affiliateUrl:"https://meli.la/24gPJod", sections:[] },
  { id:98, name:"Regata Feminina Poliamida Premium Forrada Alça Larga", category:"Moda Feminina", price:44.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_827207-MLB95333775301_102025-F-regata-feminina-poliamida-premium-forrada-alca-larga-moda.webp", affiliateUrl:"https://meli.la/31jM8z5", sections:[] },
  { id:99, name:"Roupa De Academia Conjunto Moda Fitness Feminino Calça E Top", category:"Moda Feminina", price:52.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_992742-MLB117206536873_092026-F-roupa-de-academia-conjunto-moda-fitness-feminino-calca-e-top.webp", affiliateUrl:"https://meli.la/1wEacQB", sections:[] },
  { id:100, name:"Kit Camisola Amamentação Com Robe Pós Parto", category:"Moda Feminina", price:75.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_806446-MLB110550282665_042026-F-kit-camisola-amamentaco-com-robe-pos-parto.webp", affiliateUrl:"https://meli.la/2pWpaYF", sections:[] },
  { id:101, name:"Camisa Masculina Texturizada Estilosas", category:"Moda Masculina", price:44.98, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_621726-MLB106596121845_022026-F-camisa-masculina-texturizada-estilosas.webp", affiliateUrl:"https://meli.la/1QXmp2Y", sections:[] },
  { id:102, name:"Bermuda Masculina Tactel Short Academia Treino", category:"Moda Masculina", price:34.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_923390-MLB118933210475_102026-F-bermuda-masculina-tactel-short-academia-treino-plus-size-g3.webp", affiliateUrl:"https://meli.la/1rXT2Mu", sections:[] },
  { id:103, name:"Kit 10 Cuecas Boxer Lupo Algodão Confortável Box Original", category:"Moda Masculina", price:175.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_753249-MLB84466321970_052025-F-kit-10-cuecas-boxer-lupo-algodo-confortavel-box-original.webp", affiliateUrl:"https://meli.la/2tJcnj1", sections:[] },
  { id:104, name:"Kit 18 Ventosas Com Bomba Ventosaterapia Massoterapia Zenai", category:"Beleza e Cuidados Pessoais", price:149.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_609835-MLA99258401646_112025-F.webp", affiliateUrl:"https://meli.la/1fN8kxZ", sections:[] },
  { id:105, name:"Kit Pro Minoxi Advanced 120ml + Derma Roller Barba E Cabelo", category:"Beleza e Cuidados Pessoais", price:63.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_977883-MLA112909963316_072026-F.webp", affiliateUrl:"https://meli.la/2WJzH5h", sections:[] },
  { id:106, name:"Peeling De Diamante Portatil A Vacuo Dermoabrasão Sucção", category:"Beleza e Cuidados Pessoais", price:133.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_628483-MLA121080933355_112026-F.webp", affiliateUrl:"https://meli.la/1TawitD", sections:[] },
  { id:107, name:"Inalador Nebulizador Para Asma E Bronquite Adulto E Infantil Usb ", category:"Saúde e Bem-estar", price:76.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_655923-MLB120518035498_112026-F.webp", affiliateUrl:"https://meli.la/1tj8zuB", sections:[] },
  { id:108, name:"CÚRCUMA 130mg + COLÁGENO Tipo Ii 45mg", category:"Saúde e Bem-estar", price:47.29, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_747470-MLA123669025431_122026-F.webp", affiliateUrl:"https://meli.la/2aCCebi", sections:[] },
  { id:109, name:"VITAMINA B12 Metilcobalamina - Fórmula com Máxima Pureza e Concentração - 30 Doses", category:"Saúde e Bem-estar", price:42.77, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_680174-MLA114764067791_072026-F.webp", affiliateUrl:"https://meli.la/2CHnf7P", sections:[] },
  { id:110, name:"Conjunto Feminino Academia Top Short Duplo Cintura Alta", category:"Esportes e Fitness", price:73.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_964226-MLB113050028355_062026-F-conjunto-feminino-academia-top-short-duplo-cintura-alta.webp", affiliateUrl:"https://meli.la/1YAdRV3", sections:[] },
  { id:111, name:"Kit 4 Camisas Dry Fit Academia Esportiva Com Proteção Uv", category:"Esportes e Fitness", price:99.99, originalPrice:189.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_971879-MLB87687576796_072025-F-kit-4-camisas-dry-fit-academia-esportiva-com-proteco-uv.webp", affiliateUrl:"https://meli.la/1Cz4ZNz", sections:[] },
  { id:112, name:"Calça Legging Lupo Fitness Não Fica Transparente", category:"Esportes e Fitness", price:135.99, originalPrice:228.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_971787-MLB119735418090_112026-F-calca-legging-lupo-fitness-no-fica-transparente-compresso.webp", affiliateUrl:"https://meli.la/2d5bHGH", sections:[] },
  { id:113, name:"Manta Bidim Geotexil 100m2 P/ Drenagem Amanco (drena Solo)", category:"Ferramentas e Construção", price:454.90, originalPrice:499.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_680420-MLA112429100966_062026-F.webp", affiliateUrl:"https://meli.la/2rNmuj1", sections:[] },
  { id:114, name:"Manta Térmica Ráfia P/ Telhado Duas Face 50m2 Disfoil", category:"Ferramentas e Construção", price:244.99, originalPrice:null, marketplace:"", image:"https://http2.mlstatic.com/D_NQ_NP_2X_949860-MLA112395186016_062026-F.webp", affiliateUrl:"https://meli.la/2rMm4HY", sections:[] },
  { id:115, name:"Kit Vibrador Concreto Com Mangote 1,5m x 35mm 1100W", category:"Ferramentas e Construção", price:289.90, originalPrice:369.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_903911-MLA100041284191_122025-F.webp", affiliateUrl:"https://meli.la/2LfdeUg", sections:[] },
  { id:116, name:"Central Multimídia Universal Mp5 1 Din 7 C/ Espelhamento Via Cabo", category:"Automotivo", price:192.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_970576-MLA112932808965_062026-F.webp", affiliateUrl:"https://meli.la/1UT92XF", sections:[] },
  { id:117, name:"Módulo Amplificador Taramps DS 800X4 800W RMS", category:"Automotivo", price:359.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_633486-MLA99451840668_112025-F.webp", affiliateUrl:"https://meli.la/1SLUfLx", sections:[] },
  { id:118, name:"Auto Rádio MP3 H-Tech HT-1023 Bluetooth USB SD FM Controle Remoto", category:"Automotivo", price:59.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_948834-MLA99443346554_112025-F.webp", affiliateUrl:"https://meli.la/32YR4je", sections:[] },
  { id:119, name:"Carrinho Controle Remoto Rally Jipe Max Carro Grande Bateria Recarregavel", category:"Brinquedos e Jogos", price:69.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_725150-MLA112600319145_062026-F.webp", affiliateUrl:"https://meli.la/2trkYm6", sections:[] },
  { id:120, name:"Blocos Magnéticos de Montar Camewin para Crianças, 65 Peças", category:"Brinquedos e Jogos", price:137.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_647671-MLA99991088687_112025-F.webp", affiliateUrl:"https://meli.la/24cvgr4", sections:[] },
  { id:121, name:"Kit Raquete Pega Bola Bateu Pegou com 2 Raquetes e Bola", category:"Brinquedos e Jogos", price:29.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_815684-MLA112724426646_062026-F.webp", affiliateUrl:"https://meli.la/1X6An2B", sections:[] },
  { id:122, name:"Cadeira De Descanso Musical KaBaby Bebê Balanço Vibratória", category:"Bebês e Crianças", price:254.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_685947-MLA109363931978_042026-F.webp", affiliateUrl:"https://meli.la/2FuCNbn", sections:[] },
  { id:123, name:"Kit 9 Peças Body Bebê Menino Verão Algodão Roupas Full", category:"Bebês e Crianças", price:100.75, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_928620-MLB99637869921_112025-F-kit-9-pecas-body-beb-menino-vero-algodo-roupas-full.webp", affiliateUrl:"https://meli.la/1VR4udw", sections:[] },
  { id:124, name:"Fralda Babysec Galinha Pintadinha Premium P 34 Unids", category:"Bebês e Crianças", price:53.19, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_726670-MLA99930201453_112025-F.webp", affiliateUrl:"https://meli.la/1vkRvq1", sections:[] },
  { id:125, name:"Lâmina De Tosa Pet Profissional 10,30 Ou 40 Aço Bahwolf", category:"Pet Shop", price:119.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_706510-MLB111623401732_062026-F-lmina-de-tosa-pet-profissional-1030-ou-40-aco-bahwolf.webp", affiliateUrl:"https://meli.la/2P13KU3", sections:[] },
  { id:126, name:"Soprador Secador 10. Pet Shop Banho E Tosa Profissional", category:"Pet Shop", price:398.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_963653-MLA97119122696_112025-F.webp", affiliateUrl:"https://meli.la/32xajik", sections:[] },
  { id:127, name:"Kit Chapéu E Bandana Fantasia Festa Aniversário Pet Cachorro", category:"Pet Shop", price:45.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_707241-MLB120563022609_102026-F-kit-chapeu-e-bandana-fantasia-festa-aniversario-pet-cachorro.webp", affiliateUrl:"https://meli.la/2G9sw83", sections:[] },
  { id:128, name:"Papel Decalque Waterslide para Impressora Jato de Tinta A4", category:"Papelaria e Escritório", price:77.60, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_787350-MLA99470507502_112025-F.webp", affiliateUrl:"https://meli.la/33yPgHv", sections:[] },
  { id:129, name:"Fragmentadora de Papel Eletrica Automática Trituradora Picotadora", category:"Papelaria e Escritório", price:179.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_805363-MLA96724934281_102025-F.webp", affiliateUrl:"https://meli.la/1bJE36j", sections:[] },
  { id:130, name:"Suporte Organizador De Documentos Papéis E Arquivos A4", category:"Papelaria e Escritório", price:69.80, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_605252-MLA113477914795_062026-F.webp", affiliateUrl:"https://meli.la/1V9TkS6", sections:[] },
  { id:131, name:"Kit 3 Vasos Polietileno Para Plantas Decorativo Cone Bacia", category:"Jardim e Lazer", price:78.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_984140-MLB77296337067_062024-F-kit-3-vasos-polietileno-para-plantas-decorativo-cone-bacia.webp", affiliateUrl:"https://meli.la/1D6uEqz", sections:[] },
  { id:132, name:"Tapete Grama Sintetica Decorativa 12mm Casa Flor Artificial", category:"Jardim e Lazer", price:73.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_643060-MLB84801975469_052025-F-tapete-grama-sintetica-decorativa-12mm-casa-flor-artificial.webp", affiliateUrl:"https://meli.la/2tr1gAR", sections:[] },
  { id:133, name:"Mangueira Dreno Cristal Ar Condicionado 1/2 X 1,5mm 50metros", category:"Jardim e Lazer", price:135.50, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_667669-MLB123895058351_122026-F.webp", affiliateUrl:"https://meli.la/2jxiyj1", sections:[] },
  { id:134, name:"Doppler Fetal Sonar Batimento Bebe Ultrassom + Gel Cor Rosa", category:"Acessórios e Utilidades", price:47.53, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_685568-MLA110262191466_052026-F.webp", affiliateUrl:"https://meli.la/1oGTexg", sections:[] },
  { id:135, name:"Gaveteiro Organizador 4 Gavetas Multiuso Reforçado Grande", category:"Acessórios e Utilidades", price:65.24, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_998215-MLB118962893708_112026-F-gaveteiro-organizador-4-gavetas-multiuso-reforcado-grande.webp", affiliateUrl:"https://meli.la/1bR3RPG", sections:[] },
  { id:136, name:"Pegador Para Carne Pinça Churrasco Bbq Profissional 45cm", category:"Acessórios e Utilidades", price:59.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_843120-MLA111085602746_052026-F.webp", affiliateUrl:"https://meli.la/2MeTnx4", sections:[] },
  { id:137, name:"Kit 10 Potes 1 Litro Transparente Marmita Fitness Bpa Free Tampa Hermética", category:"Ofertas e Promoções", price:29.90, originalPrice:55.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_748154-MLA114700023633_072026-F.webp", affiliateUrl:"https://meli.la/2o8ZGPc", sections:[] },
  { id:138, name:"Kit 9 Pares Meias Puma Algodão Sapatilha Invisível Original", category:"Ofertas e Promoções", price:69.90, originalPrice:199.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_872253-MLB96642336275_102025-F-kit-9-pares-meias-puma-algodo-sapatilha-invisivel-original.webp", affiliateUrl:"https://meli.la/1u3d8zT", sections:[] },
  { id:139, name:"Kit 12 Potes 1 Litro Transparente Marmita Fitness Bpa Free Tampa Hermética", category:"Ofertas e Promoções", price:39.90, originalPrice:79.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_936054-MLA113731333978_072026-F.webp", affiliateUrl:"https://meli.la/1RPVkDi", sections:[] },
  { id:140, name:"1 Mini DisplayPort Macho x 1 VGA 15 Pinos Fêmea. Tamanho: 15cm.", category:"Eletrônicos", price:99.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/13f465ef0f3af15876996a4857beaddb.webp", affiliateUrl:"https://s.shopee.com.br/9fNY6ZIj5s", sections:[] },
  { id:141, name:"H'MASTON AM57 Caixinha De Som Bluetooth Caixa De Som Bluetooth Portátil", category:"Eletrônicos", price:67.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820m0-mrv2c7fd143o1b.webp", affiliateUrl:"https://s.shopee.com.br/9KkhiAApGJ", sections:[] },
  { id:142, name:"Fone De Ouvido Bluetooth TWS Pro 3 Com Estojo Carregador Compatível Android iOS", category:"Eletrônicos", price:60.00, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-miby94umzrib4a.webp", affiliateUrl:"https://s.shopee.com.br/9ARHW1y9Gu", sections:[] },
  { id:143, name:"LG B220 Celular Bluetooth Original 2G GSM 2 Chip Telefone Com Lanterna", category:"Celulares e Acessórios", price:139.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820m1-mu4fgnba0c8zaa.webp", affiliateUrl:"https://s.shopee.com.br/115Zn9H8eu", sections:[] },
  { id:144, name:"B220 CELULAR Simples Para Idosos Ou Rural 2G", category:"Celulares e Acessórios", price:124.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-81zvp-mmunba815hc113.webp", affiliateUrl:"https://s.shopee.com.br/6q3MjxsAFC", sections:[] },
  { id:145, name:"Capinha Case Premium Space + Película Para Xiaomi Redmi 13C", category:"Celulares e Acessórios", price:22.50, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lveu79yswqzk5d.webp", affiliateUrl:"https://s.shopee.com.br/3LTUZhWFOG", sections:[] },
  { id:146, name:"Netbook Positivo Mobo S7 Notebook Laptop Com Cartão Sd De 32gb Win7 Wi-fi", category:"Informática", price:349.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mfu4eha6zi11d2.webp", affiliateUrl:"https://s.shopee.com.br/9pgyJn8GYY", sections:[] },
  { id:147, name:"Porta Notebook Personalizada | Proteção, Qualidade e Estilo", category:"Informática", price:33.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mht2dp7z9f5y61.webp", affiliateUrl:"https://s.shopee.com.br/5frPMIG26S", sections:[] },
  { id:148, name:"Mochila Olympikus Casual Notebook Escolar Trabalho", category:"Informática", price:149.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-82608-mm7ujdv616a719.webp", affiliateUrl:"https://s.shopee.com.br/6L769e1bLp", sections:[] },
  { id:149, name:"Cortina de Luz LED Branco Quente 3x3 m ou 4x3 m USB com Controle Remoto e 8 Modos", category:"Casa e Decoração", price:25.59, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rdxa-ly58kn0dlmr881.webp", affiliateUrl:"https://s.shopee.com.br/A00OWb4Fhv", sections:[] },
  { id:150, name:"Papel de Parede Madeira 3D 5m x 45cm Autoadesivo", category:"Casa e Decoração", price:14.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lu-mnno4m7wiayo70.webp", affiliateUrl:"https://s.shopee.com.br/1qegnfp3jB", sections:[] },
  { id:151, name:"10 azevinho artificial de natal,holly berry vermelho natalino", category:"Casa e Decoração", price:42.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mgazcd1z7sp1d4.webp", affiliateUrl:"https://s.shopee.com.br/9ARHXMZLqm", sections:[] },
  { id:152, name:"Misturador Rotativo de Cozinha Manteiga", category:"Cozinha e Utensílios", price:5.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7qvdi-ljnkxgfpzpxh28.webp", affiliateUrl:"https://s.shopee.com.br/6VQWMaKLGh", sections:[] },
  { id:153, name:"Sifão Sanfonado Preto Ajustável Extensivo Flexível Pia ", category:"Cozinha e Utensílios", price:17.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m0ogc2n2ryip6d.webp", affiliateUrl:"https://s.shopee.com.br/8poR8xrMsA", sections:[] },
  { id:154, name:"Mini Liquidificador Portátil Shake Take Juice Cup 6 Lâminas Recarregável", category:"Cozinha e Utensílios", price:45.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lqkdzeerd9un2b.webp", affiliateUrl:"https://s.shopee.com.br/20y70Ux12l", sections:[] },
  { id:155, name:"Sanduicheira Grill Antiaderente Black Kian 110v / 220v", category:"Eletrodomésticos", price:60.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-82613-mkwrhezmhq0xec.webp", affiliateUrl:"https://s.shopee.com.br/W9JDpEFWW", sections:[] },
  { id:156, name:"Micro-ondas Midea Mastercook 20L Branco 127V", category:"Eletrodomésticos", price:469.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825b9-mqot0k65jdhd23.webp", affiliateUrl:"https://s.shopee.com.br/5qApZmTZ0d", sections:[] },
  { id:157, name:"Máquina de Lavar Electrolux 15kg Branca Essential Care com Cesto", category:"Eletrodomésticos", price:1949.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rfgx-m9yiuyct4ugc5e.webp", affiliateUrl:"https://s.shopee.com.br/9Kkhkh8vvS", sections:[] },
  { id:158, name:"Kit ate 2 Cinta Modeladora Feminina Pala Cintura Alta Reduz Barriga Empina Bumbum", category:"Moda Feminina", price:24.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825ad-muhydkaiqex156.webp", affiliateUrl:"https://s.shopee.com.br/5VXzBpJ9VX", sections:[] },
  { id:159, name:"Vestido Feminino Curto Rodado Camponesa Alcinha Estampado", category:"Moda Feminina", price:57.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhkgczey3h8h38.webp", affiliateUrl:"https://s.shopee.com.br/7VJ3Zc8Zca", sections:[] },
  { id:160, name:"Camisa Cropped Feminina Manga Longa Social Casual ", category:"Moda Feminina", price:46.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lh-movd79qf7vuoa7.webp", affiliateUrl:"https://s.shopee.com.br/AKdG4VH1KN", sections:[] },
  { id:161, name:"Camiseta Masculina Streetwear Original 100% Algodão ", category:"Moda Masculina", price:69.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-7r98o-mbdytpo06sc9d3.webp", affiliateUrl:"https://s.shopee.com.br/BWSqOU1kW", sections:[] },
  { id:162, name:"Camiseta Masculina 100% Algodão Paris Torre Listras Camisa Casual Manga Curta", category:"Moda Masculina", price:79.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mbzuxxxbx7s746.webp", affiliateUrl:"https://s.shopee.com.br/6AnfzUIlj0", sections:[] },
  { id:163, name:"KIT CAMISETA DRY FIT E SHORT TACTEL BMW- Qualidade Premium", category:"Moda Masculina", price:139.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhaksyitl8n918.webp", affiliateUrl:"https://s.shopee.com.br/qm9dodtej", sections:[] },
  { id:164, name:"Kit 2 Óleos Extraordinário Elseve 100ml Nutrição Profunda", category:"Beleza e Cuidados Pessoais", price:69.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ly-mw64h30g6cchb9.webp", affiliateUrl:"https://s.shopee.com.br/60UFnOIYG8", sections:[] },
  { id:165, name:"MEGA HIDRATAÇÃO OURO MARROQUINO EFEITO TEIA | ANTIFRIZZ", category:"Beleza e Cuidados Pessoais", price:39.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8259h-mvrwlketvcw589.webp", affiliateUrl:"https://s.shopee.com.br/5Av8nvkVUs", sections:[] },
  { id:166, name:"Mimo para o seu Cabelo - Exclusivo da Nevita", category:"Beleza e Cuidados Pessoais", price:199.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m9esahwbl4xl4e.webp", affiliateUrl:"https://s.shopee.com.br/9KkhliN0sP", sections:[] },
  { id:167, name:"Ksm-66 60 Caps Sono, Cansaço, Estresse, Energia, Equilíbrio e Bem-Estar Natural", category:"Saúde e Bem-estar", price:42.00, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lx-mraiwk12madj51.webp", affiliateUrl:"https://s.shopee.com.br/5VXzCmzB2c", sections:[] },
  { id:168, name:"Kit 3 Gummy Original Hair + Vitamina C + D Bem-estar e beleza", category:"Saúde e Bem-estar", price:142.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820le-ms1dmwnf1w5ja8.webp", affiliateUrl:"https://s.shopee.com.br/9Kkhlu0ZDX", sections:[] },
  { id:169, name:"Melatonina com Triptofano 1000mg 60 Comprimidos Maracujá", category:"Saúde e Bem-estar", price:59.00, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lh-mwwdryr1bjeq0b.webp", affiliateUrl:"https://s.shopee.com.br/6VQWOnMGYf", sections:[] },
  { id:170, name:"Whey Protein 900g Muito Barato Bom e Saboroso", category:"Esportes e Fitness", price:39.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820lb-mw2xrzwxrugxba.webp", affiliateUrl:"https://s.shopee.com.br/W9JFrTU7u", sections:[] },
  { id:171, name:"Kit 23 Alimentos em Pó 100g Cada Natural Energia Força e Treino Fitness Uso Diário e Prático", category:"Esportes e Fitness", price:124.99, originalPrice:null, marketplace:"Shopee", image:"https://down-tx-br.img.susercontent.com/br-11134207-820la-mtzar1u4n4si7b.webp", affiliateUrl:"https://s.shopee.com.br/8VBapDBq84", sections:[] },
  { id:172, name:"Bicicleta Bike Ergometrica Spinning Academia Fitness Profissional 120kg", category:"Esportes e Fitness", price:489.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m8dq90menppta0.webp", affiliateUrl:"https://s.shopee.com.br/4B2bfXTWMl", sections:[] },
  { id:173, name:"Bateria Makita 18V 3.0Ah para Ferramentas Elétricas Makita 18V ", category:"Ferramentas e Construção", price:449.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rd4l-lvkiecvpwjnae3.webp", affiliateUrl:"https://s.shopee.com.br/5qApen5TPC", sections:[] },
  { id:174, name:"Caixa de Ferramentas Grande Reforçada Caixa para guardar ferramentas", category:"Ferramentas e Construção", price:22.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-820m6-mv1vraixhc025d.webp", affiliateUrl:"https://s.shopee.com.br/8poRFL3Ol1", sections:[] },
  { id:175, name:"40 Peças / 46 Peças Jogo De Chave Catraca Caixa De Ferramentas", category:"Ferramentas e Construção", price:29.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820l9-mqt86n8incape7.webp", affiliateUrl:"https://s.shopee.com.br/8fV13A0ngI", sections:[] },
  { id:176, name:"Amplificador Taramps T12000 Chipeo 12000W Rms", category:"Automotivo", price:2849.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rd62-m7qjis8m9ky5e9.webp", affiliateUrl:"https://s.shopee.com.br/6L76H11mku", sections:[] },
  { id:177, name:"Alto Falante Qvs 12 250rms Woofer Medio Grave", category:"Automotivo", price:239.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825bc-mr7n8kyl5bsxbd.webp", affiliateUrl:"https://s.shopee.com.br/3VmutveP9h", sections:[] },
  { id:178, name:"Super Tweeter Musicall Tm 400 Trio 300w St 400 Preto St400", category:"Automotivo", price:149.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820le-mp2evt0isa2t5f.webp", affiliateUrl:"https://s.shopee.com.br/4fysIDryzd", sections:[] },
  { id:179, name:"Bicicleta Infantil Aro 12 Freio Tambor 1 Marcha Cestinha Nathor C/ Rodinha Menina", category:"Brinquedos e Jogos", price:199.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134201-820lg-mqyemhwtko3o9e.webp", affiliateUrl:"https://s.shopee.com.br/9V483EFAG0", sections:[] },
  { id:180, name:"Lança Bolhas Sabão Automático Brinquedo Infantil Menino Menina", category:"Brinquedos e Jogos", price:22.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820me-mowqrc9hs6bpfa.webp", affiliateUrl:"https://s.shopee.com.br/8fV13lPace", sections:[] },
  { id:181, name:"Kit 48 Carrinhos com Fricção de Lata Metálica Coloridos", category:"Brinquedos e Jogos", price:65.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mddjirck6er6d1.webp", affiliateUrl:"https://s.shopee.com.br/2VuNiWFm6F", sections:[] },
  { id:182, name:"Fralda Pampers Confort Sec Jumbo Plus G com 128un", category:"Bebês e Crianças", price:169.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rblv-lmyra1bqmje1f0.webp", affiliateUrl:"https://s.shopee.com.br/6fjwgJrwkH", sections:[] },
  { id:183, name:"Creme Multifuncional #Todecachinho Baby Salon Line", category:"Bebês e Crianças", price:13.59, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-8258f-muxm02vlhzpc79.webp", affiliateUrl:"https://s.shopee.com.br/9KkhrJayGA", sections:[] },
  { id:184, name:"Toalha Umedecida Meu Bebê Ultra 500 Folhas", category:"Bebês e Crianças", price:54.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-7rdw7-lz575a3eoft2f3.webp", affiliateUrl:"https://s.shopee.com.br/Lpt8qtwhY", sections:[] },
  { id:185, name:"600 Adesivos Pet Coleção Mini Penteado Pet Shop Laço Banho E Tosa Aplique Cães e Gatos", category:"Pet Shop", price:16.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mbjr3qj8lp4oad.webp", affiliateUrl:"https://s.shopee.com.br/40jBVhTwpO", sections:[] },
  { id:186, name:"Kit Banho a Seco Pet Clean Sem Enxague 500ml + Perfume Colonia ", category:"Pet Shop", price:27.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-825a9-mqux2gztw4jn3d.webp", affiliateUrl:"https://s.shopee.com.br/2qXE7dSS0y", sections:[] },
  { id:187, name:"Chuveirinho Com Aquecedor Banho E Tosa Ducha Pet Shop Lorenzetti ", category:"Pet Shop", price:453.19, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/24d5d3df07278999ae913b9fcf9fc7bb.webp", affiliateUrl:"https://s.shopee.com.br/2LaxWtLVjc", sections:[] },
  { id:188, name:"Pistola De Cola Quente Pequena Bivolt + 10 Bastões De Cola Quente Fino", category:"Papelaria e Escritório", price:19.99, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ln-mrbvaxurr1mv50.webp", affiliateUrl:"https://s.shopee.com.br/W9JLdTa67", sections:[] },
  { id:189, name:"Pasta Sanfonada Com 12 Divisórias ou Pasta Prancheta Tamanho A4", category:"Papelaria e Escritório", price:11.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m3njv00ndrugd2.webp", affiliateUrl:"https://s.shopee.com.br/2VuNjOB9Ep", sections:[] },
  { id:190, name:"30 Adesivos de Mini Tubete 8cm Personalizado Peppa Pig", category:"Papelaria e Escritório", price:19.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7qukw-lfird7jocq0r2e.webp", affiliateUrl:"https://s.shopee.com.br/7fcTszbS5s", sections:[] },
  { id:191, name:"Afasta Espanta Cobra Aranhas E Escorpiões Repelente da mutant", category:"Jardim e Lazer", price:119.90, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-7r98o-maozwf74cr9581.webp", affiliateUrl:"https://s.shopee.com.br/5LEZ6z8bsa", sections:[] },
  { id:192, name:"Kit 2 Dimy Esterco de Galinha 1kg Cada Adubo Orgânico Para Horta Jardim", category:"Jardim e Lazer", price:58.89, originalPrice:null, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134275-820mg-mth8eicjm3urbd.webp", affiliateUrl:"https://s.shopee.com.br/7AgDIU6r2C", sections:[] },
  { id:193, name:"Leve 5 Adubos Dimy NPK 04-14-08 Líquido 120ml Cada", category:"Jardim e Lazer", price:68.89, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134275-820m7-mth8egtm1jpc33.webp", affiliateUrl:"https://s.shopee.com.br/7fcTtTywbR", sections:[] },
  { id:194, name:"Guarda-Chuva Transparente Grande Reforçado Anti Vento 8 Varetas", category:"Acessórios e Utilidades", price:24.99, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-820mg-mnivz3e26tc256.webp", affiliateUrl:"https://s.shopee.com.br/60UFudUlcl", sections:[] },
  { id:195, name:"Super Guarda Chuva Sombrinha Dupla Face Com Proteção Solar UV ", category:"Acessórios e Utilidades", price:22.99, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81z1k-mezt93deoi6f71.webp", affiliateUrl:"https://s.shopee.com.br/4VfS7ztIvr", sections:[] },
  { id:196, name:"Boné Masculino Esporte Pesca Aba Curva Bad Fish Verde Oliva", category:"Acessórios e Utilidades", price:64.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/sg-11134201-7qvev-lja8j5lw3bie77.webp", affiliateUrl:"https://s.shopee.com.br/8fV15nj5U8", sections:[] },
  { id:197, name:"Fone de Ouvido Bluetooth 5.0 Sem Fio Headset Bateria de Longa Duração", category:"Ofertas e Promoções", price:45.90, originalPrice:78.90, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-820ls-mwx090l5zbwj5c.webp", affiliateUrl:"https://s.shopee.com.br/6q3MuVf6sj", sections:[] },
  { id:198, name:"Tela Projetor 72 (120x100cm) Premium Fosca + Cordão", category:"Ofertas e Promoções", price:119.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81ztc-mjqxrd4k38xv13.webp", affiliateUrl:"https://s.shopee.com.br/W9JN3lF8J", sections:[] },
  { id:199, name:"Panettone Lindt Gotas de Chocolate 400g", category:"Ofertas e Promoções", price:99.90, originalPrice:null, marketplace:"Shopee", image:"https://down-aka-br.img.susercontent.com/br-11134207-81z1k-mf8jc4m971fp4a.webp", affiliateUrl:"https://s.shopee.com.br/7AgDJPshq3", sections:[] },
  { id:200, name:"Caixa De Som Bluetooth Boombox 4 Jbl 210w Prova D'água Azul", category:"Eletrônicos", price:2599.99, originalPrice:2999.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_658924-MLA100041638211_122025-F.webp", affiliateUrl:"https://meli.la/2MHpPsw", sections:[] },
  { id:201, name:"Fone de Ouvido Soundcore P20i Bluetooth 5.3 Grave Potente", category:"Eletrônicos", price:149.90, originalPrice:299.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_709113-MLA99494499900_112025-F.webp", affiliateUrl:"https://meli.la/33TRvLT", sections:[] },
  { id:202, name:"Esmerilhadeira Lixadeira Angular 900w 115mm 11000rpm Cor M14", category:"Ferramentas e Construção", price:98.90, originalPrice:299.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_955197-MLB124260521759_122026-F-esmerilhadeira-lixadeira-angular-900w-115mm-11000rpm-cor-m14.webp", affiliateUrl:"https://meli.la/1hNG6mi", sections:[] },
  { id:203, name:"Parafusadeira e Furadeira Inova 21V de Impacto Sem Fio com 2 Baterias e Maleta", category:"Ferramentas e Construção", price:115.00, originalPrice:299.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_914105-MLA110995470274_052026-F.webp", affiliateUrl:"https://meli.la/2v1mQSM", sections:[] },
  { id:204, name:"Máquina De Solda Inversora Aitoolzo Mig/mag/tig/mma Bivolt", category:"Ferramentas e Construção", price:587.90, originalPrice:1298.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_866786-MLA116473074539_082026-F.webp", affiliateUrl:"https://meli.la/1BcwuvB", sections:[] },
  { id:205, name:"Esmerilhadeira Lixadeira Angular 880w 115mm 11000rpm", category:"Ferramentas e Construção", price:157.49, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_854329-MLB117823533677_092026-F-esmerilhadeira-lixadeira-angular-880w-115mm-11000rpm.webp", affiliateUrl:"https://meli.la/1Wz8MPM", sections:[] },
  { id:206, name:"Máquina de Solda Inversora MMA Trato TIN130 130A 220V", category:"Ferramentas e Construção", price:185.90, originalPrice:439.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_824319-MLA99500562532_112025-F.webp", affiliateUrl:"https://meli.la/234FxSn", sections:[] },
  { id:207, name:"Maleta Plástica Organizadora Master 17'' Com Divisórias", category:"Ferramentas e Construção", price:89.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_678229-MLA100028041053_122025-F.webp", affiliateUrl:"https://meli.la/1KC3z14", sections:[] },
  { id:208, name:"Lavadora A Jato De Alta Pressão Portátil Recarregável 2 Baterias Com Maleta", category:"Ferramentas e Construção", price:108.90, originalPrice:189.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_785124-MLA101684683842_122025-F.webp", affiliateUrl:"https://meli.la/1hffkHh", sections:[] },
  { id:209, name:"Parafusadeira Furadeira À Bateria Com Kit Completo 134 Peças", category:"Ferramentas e Construção", price:249.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_Q_NP_964771-MLB119718695435_102026-F-parafusadeira-furadeira-bateria-com-kit-completo-134-pecas.webp", affiliateUrl:"https://meli.la/1fAx8Xv", sections:[] },
  { id:210, name:"Kit Maleta de Ferramentas Worker 110 Peças Cromo Vanádio Completo", category:"Ferramentas e Construção", price:339.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_609971-MLA99981273985_112025-F.webp", affiliateUrl:"https://meli.la/2b6fugp", sections:[] },
  { id:211, name:"Esmerilhadeira Lixadeira Portátil Sem Fio MIHAYU Mini Compacta E Versátil", category:"Ferramentas e Construção", price:89.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_898326-MLA120694715857_112026-F.webp", affiliateUrl:"https://meli.la/2QCD3mx", sections:[] },
  { id:212, name:"Parafusadeira Furadeira Á Bateria 3/8 12v Litio Recarregável", category:"Ferramentas e Construção", price:59.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_981755-MLB101180850130_122025-F-parafusadeira-furadeira-a-bateria-38-12v-litio-recarregavel.webp", affiliateUrl:"https://meli.la/1cawToH", sections:[] },
  { id:213, name:"Parafusadeira e Furadeira de Impacto Inova Cases", category:"Ferramentas e Construção", price:128.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_813543-MLA88739702430_082025-F.webp", affiliateUrl:"https://meli.la/1Ytxr9B", sections:[] },
  { id:214, name:"Kit de Ferramentas The Black Tools com 129 Peças", category:"Ferramentas e Construção", price:209.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_618929-MLA99520369354_112025-F.webp", affiliateUrl:"https://meli.la/2NLm78a", sections:[] },
  { id:215, name:"Jogo Kit Caixa Ferramentas 129 Pçs Estojo Plastico Maleta", category:"Ferramentas e Construção", price:139.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_831291-MLB114198224250_082026-F-jogo-kit-caixa-ferramentas-129-pcs-estojo-plastico-maleta.webp", affiliateUrl:"https://meli.la/2Xq6PhA", sections:[] },
  { id:216, name:"Escova De Aço Para Roçadeira Universal Limpa Calçadas Cinza", category:"Ferramentas e Construção", price:34.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_799468-MLA110553776490_052026-F.webp", affiliateUrl:"https://meli.la/17RMsmX", sections:[] },
  { id:217, name:"Alicate Amperímetro Multímetro Digital Profissional Medição", category:"Ferramentas e Construção", price:62.40, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_600252-MLB118917568465_102026-F-alicate-amperimetro-multimetro-digital-profissional-medicao.webp", affiliateUrl:"https://meli.la/2JpakEw", sections:[] },
  { id:218, name:"Lavadora de Alta Pressão Compacta WAP WL 1800 1400W", category:"Ferramentas e Construção", price:549.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_914656-MLA112812146736_072026-F.webp", affiliateUrl:"https://meli.la/1tg5UAV", sections:[] },
  { id:219, name:"Trena Nivel A Laser Alta Precisão Com Regua Profissional", category:"Ferramentas e Construção", price:30.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_819482-MLB117918644021_092026-F-trena-nivel-a-laser-alta-precisao-com-regua-profissional.webp", affiliateUrl:"https://meli.la/1xtyLF9", sections:[] },
  { id:220, name:"Kit Jogo De Ferramentas Completo 122 Peças Com Soquetes", category:"Ferramentas e Construção", price:109.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_666540-MLA114108111681_072026-F.webp", affiliateUrl:"https://meli.la/2WELvNZ", sections:[] },
  { id:221, name:"Kit Ferramentas Jogo 26pc Residencial Caixa Maleta Completa W&G", category:"Ferramentas e Construção", price:78.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_652218-MLA112717184404_062026-F.webp", affiliateUrl:"https://meli.la/1kPCDct", sections:[] },
  { id:222, name:"Parafusadeira Furadeira 48v Profissional 2 Baterias Sem Fio", category:"Ferramentas e Construção", price:149.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_680553-MLA122968673729_122026-F.webp", affiliateUrl:"https://meli.la/316gBA4", sections:[] },
  { id:223, name:"Chave Impacto Kinetx 880nm Brushless 21v+2 Bat Kit Completo", category:"Ferramentas e Construção", price:199.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_611007-MLB112227491929_052026-F-chave-impacto-kinetx-880nm-brushless-21v2-bat-kit-completo.webp", affiliateUrl:"https://meli.la/1QJV6Bf", sections:[] },
  { id:224, name:"Pistola De Pintura 400w Profissional Elétrica Pulverizadora 800ml", category:"Ferramentas e Construção", price:149.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_608185-MLA116808891791_082026-F.webp", affiliateUrl:"https://meli.la/27M4h1t", sections:[] },
  { id:225, name:"Torneira Gourmet Luxo Com Filtro Puficador Flexível Cozinha Parede 2 Jatos", category:"Ferramentas e Construção", price:69.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_927129-MLA112699030614_062026-F.webp", affiliateUrl:"https://meli.la/1LzFXf6", sections:[] },
  { id:226, name:"Chuveiro Lorenzetti Acqua Duo Ultra Eletrônico Preto/Cromado", category:"Ferramentas e Construção", price:692.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_706063-MLA119126062688_112026-F.webp", affiliateUrl:"https://meli.la/1p8ZfkA", sections:[] },
  { id:227, name:"Filtro De Linha Extensão Régua Elétrica Bivolt Usb Tipo C", category:"Ferramentas e Construção", price:34.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_966957-MLB114597126661_072026-F-filtro-de-linha-extensao-regua-eletrica-bivolt-usb-tipo-c.webp", affiliateUrl:"https://meli.la/18G7HcU", sections:[] },
  { id:228, name:"Adaptador Universal Tomada Benjamim Com 3 Entradas Bivolt", category:"Ferramentas e Construção", price:41.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_629050-MLA115209282339_072026-F.webp", affiliateUrl:"https://meli.la/1kZs23a", sections:[] },
  { id:229, name:"Torneira Com Filtro 3 Jatos Para Cozinha Gourmet de Parede Preta Silicone Flexível", category:"Ferramentas e Construção", price:109.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_825832-MLA116417195804_092026-F.webp", affiliateUrl:"https://meli.la/1wdjuVA", sections:[] },
  { id:230, name:"Chuveiro Ducha Flatt Quadrado Aquecedor Solar Gás", category:"Ferramentas e Construção", price:19.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_871140-MLB117700898861_092026-F-chuveiro-ducha-flatt-quadrado-aquecedor-solar-gas.webp", affiliateUrl:"https://meli.la/2pBcFp2", sections:[] },
  { id:231, name:"Torneira De Pia Gourmet Flexível De Parede Jato ", category:"Ferramentas e Construção", price:33.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_821274-MLA104647766979_012026-F.webp", affiliateUrl:"https://meli.la/1mjLeja", sections:[] },
  { id:232, name:"Tinta Anti Térmica Redutora De Calor Telha Laje Acabamento Fosco Cor Branco", category:"Ferramentas e Construção", price:144.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_711438-MLA99448693542_112025-F.webp", affiliateUrl:"https://meli.la/1mxYD3C", sections:[] },
  { id:233, name:"Cabo Flexivel 6mm Voltnova Com 100 Metros 750v Anti-chama", category:"Ferramentas e Construção", price:108.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_715040-MLB118142487345_092026-F-cabo-flexivel-6mm-voltnova-com-100-metros-750v-anti-chama.webp", affiliateUrl:"https://meli.la/15fCjqf", sections:[] },
  { id:234, name:"Granito Líquido Autonivelante Ag Cinza Corumbá", category:"Ferramentas e Construção", price:119.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_752243-MLB120779626902_112026-F-granito-liquido-autonivelante-ag-cinza-corumba.webp", affiliateUrl:"https://meli.la/1PMvGrg", sections:[] },
  { id:235, name:"Gerador Portátil Toyama TG3100CXR Bivolt 3,1kW Gasolina AVR 115V/230V", category:"Ferramentas e Construção", price:1699.90, originalPrice:1929.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_858665-MLA113771763025_062026-F.webp", affiliateUrl:"https://meli.la/2RRyXn6", sections:[] },
  { id:236, name:"Vaso Sanitário Tubrax Monobloco Vab0002 Caixa Acoplada", category:"Ferramentas e Construção", price:589.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_632053-MLA96114658485_102025-F.webp", affiliateUrl:"https://meli.la/2KFmrzJ", sections:[] },
  { id:237, name:"Escada Multifuncional 4x5 Zumax 20 Degraus 5,15m", category:"Ferramentas e Construção", price:634.90, originalPrice:979.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_793573-MLB109019759965_032026-F-escada-multifuncional-4x5-zumax-20-degraus-515m.webp", affiliateUrl:"https://meli.la/1uRvjar", sections:[] },
  { id:238, name:"Painel Solar Placa Fotovoltaica 585w Bifacial Renepv voc52,01v vmp43.83v", category:"Ferramentas e Construção", price:829.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_620853-MLA98082917042_112025-F.webp", affiliateUrl:"https://meli.la/1bPHC5j", sections:[] },
  { id:239, name:"Manta Liquida Emborrachada 18kg Impermebilizante Premium", category:"Ferramentas e Construção", price:229.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_768466-MLA118911655995_102026-F.webp", affiliateUrl:"https://meli.la/1xBDLrc", sections:[] },
  { id:240, name:"Tomada Dupla De Parede Com Usb E Usb-c 10a Bivolt Branca Duxecom", category:"Ferramentas e Construção", price:26.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_682449-MLA110957610250_052026-F.webp", affiliateUrl:"https://meli.la/2Sz2k3x", sections:[] },
  { id:241, name:"Isopor Térmico P/ Forro Eps Acabamento Parede Acústico T2", category:"Ferramentas e Construção", price:119.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_924822-MLB116495354312_092026-F-isopor-termico-p-forro-eps-acabamento-parede-acustico-t2.webp", affiliateUrl:"https://meli.la/2jJwXJJ", sections:[] },
  { id:242, name:"CHUVEIRO LOREN SHOWER ULTRA ELETRO 7500W", category:"Ferramentas e Construção", price:159.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_754597-MLA120783935384_112026-F.webp", affiliateUrl:"https://meli.la/2iLwPEk", sections:[] },
  { id:243, name:"Escada Alumínio Dobrável 5 Degraus Mor Prata Azul", category:"Ferramentas e Construção", price:219.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_870733-MLA119353060071_102026-F.webp", affiliateUrl:"https://meli.la/1f9Yv8U", sections:[] },
  { id:244, name:"Isopor Placa Eps T1 F Antichamas 1000x500x10mm 25 Unidades", category:"Ferramentas e Construção", price:256.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_919914-MLB121860420440_122026-F.webp", affiliateUrl:"https://meli.la/1haZWj7", sections:[] },
  { id:245, name:"Gabinete Para Banheiro Com Cuba Compacta Design Clean", category:"Ferramentas e Construção", price:198.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_734184-MLB115331555175_072026-F-gabinete-para-banheiro-com-cuba-compacta-design-clean.webp", affiliateUrl:"https://meli.la/2Nt9rUm", sections:[] },
  { id:246, name:"Tinta Latex Acrílica Pintura Parede Econômica 3,6 Qualyvinil", category:"Ferramentas e Construção", price:44.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_810577-MLB117277129740_102026-F-tinta-latex-acrilica-pintura-parede-economica-36-qualyvinil.webp", affiliateUrl:"https://meli.la/29n2uFu", sections:[] },
  { id:247, name:"Chuveiro Zagonel Quadratta Eletrônico 10 Níveis", category:"Ferramentas e Construção", price:194.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_762657-MLB117073655183_092026-F-chuveiro-zagonel-quadratta-eletronico-10-niveis.webp", affiliateUrl:"https://meli.la/1yjwgX5", sections:[] },
  { id:248, name:"Extensão Elétrica 15 Metros 10a Cabo Pp 2x1,0 Reforçada", category:"Ferramentas e Construção", price:39.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_766537-MLA100085059353_122025-F.webp", affiliateUrl:"https://meli.la/2ZCmV2W", sections:[] },
  { id:249, name:"Torneira Gourmet Cozinha Monocomando Bancada Preta", category:"Ferramentas e Construção", price:169.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_739441-MLA115285320950_082026-F.webp", affiliateUrl:"https://meli.la/1A71bfx", sections:[] },
  { id:250, name:"Gerador de energia monofásico com tecnologia Avr 127/220V", category:"Ferramentas e Construção", price:1849.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_965948-MLA87635940077_072025-F.webp", affiliateUrl:"https://meli.la/2RNUnR9", sections:[] },
  { id:251, name:"Gabinete Armario De Banheiro 100% Mdf - Riva Com Nicho 60cm", category:"Ferramentas e Construção", price:234.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_790272-MLB113471721623_062026-F-gabinete-armario-de-banheiro-100-mdf-riva-com-nicho-60cm.webp", affiliateUrl:"https://meli.la/2cRew4w", sections:[] },
  { id:252, name:"Torneira Para Banheiro Preto Fosco Em ABS Bica Baixa Com Arejador", category:"Ferramentas e Construção", price:39.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_681040-MLA115149192152_082026-F.webp", affiliateUrl:"https://meli.la/1iCNeKF", sections:[] },
  { id:253, name:"Porta Sanfonada Pvc 210x70cm Branca Fortlev Cor Branco", category:"Ferramentas e Construção", price:87.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_976508-MLA95960509071_102025-F.webp", affiliateUrl:"https://meli.la/1SHR7Nw", sections:[] },
  { id:254, name:"Escada Telescopica 3,8m 13 Degraus Antiderrapante", category:"Ferramentas e Construção", price:424.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_619944-MLB116712917975_082026-F-escada-telescopica-38m-13-degraus-antiderrapante.webp", affiliateUrl:"https://meli.la/17CtjHP", sections:[] },
  { id:255, name:"Auto Transformador Bivolt 127v 220v Tech Max 7000VA 3850w", category:"Ferramentas e Construção", price:301.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_704485-MLA113118427126_072026-F.webp", affiliateUrl:"https://meli.la/2hNnaFt", sections:[] },
  { id:256, name:"Bomba Pressurizadora De 1/2cv Com Pressostato Vonder", category:"Ferramentas e Construção", price:444.99, originalPrice:749.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_773607-MLA99597844254_122025-F.webp", affiliateUrl:"https://meli.la/2FipG5P", sections:[] },
  { id:257, name:"Tinta Acrílica Eucatex Peg E Pinte 18l Branco Neve Fosco", category:"Ferramentas e Construção", price:169.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_897055-MLA121764018673_112026-F.webp", affiliateUrl:"https://meli.la/1B6v3AV", sections:[] },
  { id:258, name:"Capa Térmica Para Caixas D Água Incap 1000 Litros.", category:"Ferramentas e Construção", price:329.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_897853-MLB117755676769_092026-F-capa-termica-para-caixas-d-agua-incap-1000-litros.webp", affiliateUrl:"https://meli.la/2782kcu", sections:[] },
  { id:259, name:"Telha Pvc Plan Precon 2.42x0.88m Terracota", category:"Ferramentas e Construção", price:81.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_656997-MLA123201134861_122026-F.webp", affiliateUrl:"https://meli.la/1DRDS3e", sections:[] },
  { id:260, name:"Projetor Portátil HY300 Mini 4K Compatível Android 11 Wi-Fi 5G Bluetooth", category:"Eletrônicos", price:186.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_718535-MLA118804344680_102026-F.webp", affiliateUrl:"https://meli.la/1yyUmQo", sections:[] },
  { id:261, name:"Tv Stick Wi-fi Smart Tv Android Hdmi Tv Fire Tv Stick - Preto - Padrão", category:"Eletrônicos", price:147.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_796276-MLA97582059395_112025-F.webp", affiliateUrl:"https://meli.la/2b4py64", sections:[] },
  { id:262, name:"Fone De Ouvido Bluetooth Sem Fio Headset Regulável", category:"Eletrônicos", price:28.49, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_909186-MLA120312476131_102026-F.webp", affiliateUrl:"https://meli.la/2tKSide", sections:[] },
  { id:263, name:"Caixa de Som LG XBOOM XL9T Bluetooth 5.1, 1000W, Som Potente", category:"Eletrônicos", price:2404.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_833586-MLA108501890077_032026-F.webp", affiliateUrl:"https://meli.la/2bBvp5y", sections:[] },
  { id:264, name:"Cabo Conversor Estabilizador Para Starlink Mini 12v/24v Para 30v ", category:"Eletrônicos", price:129.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_936046-MLA115512889393_082026-F.webp", affiliateUrl:"https://meli.la/1CRd5ub", sections:[] },
  { id:265, name:"Smart TV Tronos de 43 Full HD LED com Android e Wi-Fi – Preto", category:"Eletrônicos", price:1406.90, originalPrice:1729.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_790450-MLA95657343772_102025-F.webp", affiliateUrl:"https://meli.la/1CLvS8R", sections:[] },
  { id:266, name:"Smart Tv 32 Philco P32vik Roku Led Dolby Audio Hdr Wi-fi 110/220v", category:"Eletrônicos", price:1049.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_904550-MLA100972962937_122025-F.webp", affiliateUrl:"https://meli.la/1XbzzDi", sections:[] },
  { id:267, name:"Fone De Ouvido Bluetooth 5.1 Sem Fio Tws Wireless Bateria Longa Duração", category:"Eletrônicos", price:24.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_960127-MLA109738568733_032026-F.webp", affiliateUrl:"https://meli.la/1uF7eKP", sections:[] },
  { id:268, name:"Drone E88 4K Preto Com Câmera, para Iniciantes e 2 Baterias", category:"Eletrônicos", price:181.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_702285-MLA80802875108_112024-F.webp", affiliateUrl:"https://meli.la/2HMabyo", sections:[] },
  { id:269, name:"Alexa Caixa De Som Inteligente Comando Voz Portátil Bluetoot", category:"Eletrônicos", price:134.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_689777-MLB119451171478_112026-F-alaxe-caixa-de-som-inteligente-comando-voz-portatil-bluetoot.webp", affiliateUrl:"https://meli.la/1YxMUVo", sections:[] },
  { id:270, name:"Smart TV Rig Vizzion 32 LED HD Com Google TV, HDR10 e Dolby Audio", category:"Eletrônicos", price:881.00, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_703033-MLA121069153712_122026-F.webp", affiliateUrl:"https://meli.la/22wNAAw", sections:[] },
  { id:271, name:"Caixa De Som Bluetooth 5.1 Portátil 40w Potente Ip67 Tws", category:"Eletrônicos", price:74.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_886050-MLB107998917732_032026-F-caixa-de-som-bluetooth-51-portatil-40w-potente-ip67-tws.webp", affiliateUrl:"https://meli.la/2uTuttU", sections:[] },
  { id:272, name:"Leitor De Mini Dvd 1080p Hd Player Saída Hdmi Entrada Usb/tf", category:"Eletrônicos", price:229.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_968958-MLB115624203322_092026-F-leitor-de-mini-dvd-1080p-hd-player-saida-hdmi-entrada-usbtf.webp", affiliateUrl:"https://meli.la/286CkJN", sections:[] },
  { id:273, name:"Fone de Ouvido Bluetooth TWS Esportivo com Gancho para Academia e Corrida", category:"Eletrônicos", price:49.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_851890-MLA108089943024_032026-F.webp", affiliateUrl:"https://meli.la/1TqUKrM", sections:[] },
  { id:274, name:"Projetor Smart Portátil Full Hd 4k Android 11 Wi-fi Bluetooth Mini Projetor", category:"Eletrônicos", price:219.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_952448-MLA123554787041_122026-F.webp", affiliateUrl:"https://meli.la/1jPykTt", sections:[] },
  { id:275, name:"Alexa Caixa De Som Inteligente Comando Voz Portátil Sem Fio", category:"Eletrônicos", price:64.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_813959-MLB115351081126_082026-F-alaxe-caixa-de-som-inteligente-comando-voz-portatil-sem-fio.webp", affiliateUrl:"https://meli.la/27UqCt3", sections:[] },
  { id:276, name:"Fone De Ouvido Bluetooth Sem Fio Over Ear Air Top Dr Hank Headphone Premium", category:"Eletrônicos", price:39.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_693047-MLA114452946011_072026-F.webp", affiliateUrl:"https://meli.la/16vD2Rp", sections:[] },
  { id:277, name:"Cabo Starlink Mini 12v/24v Para 30v Conversor Veicular 3m", category:"Eletrônicos", price:123.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_781709-MLB112163929816_062026-F-cabo-starlink-mini-12v24v-para-30v-conversor-veicular-3m.webp", affiliateUrl:"https://meli.la/33HqVr9", sections:[] },
  { id:278, name:"Projetor Portátil 4k Hd Android 11.0 Smart Wifi 5g Bluetooth", category:"Eletrônicos", price:179.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_828936-MLB88748640584_082025-F-projetor-portatil-4k-hd-android-110-smart-wifi-5g-bluetooth.webp", affiliateUrl:"https://meli.la/1Rjz4Mx", sections:[] },
  { id:279, name:"Fone de Ouvido Sem Fio Mertto YYK525 Bluetooth 5.1 com Microfone", category:"Eletrônicos", price:92.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_652266-MLA96147235801_102025-F.webp", affiliateUrl:"https://meli.la/2ad5thb", sections:[] },
  { id:280, name:"Smartphone Jovi Y21 256GB 4GB RAM + 4GB RAM Expansível Câmera 50mp", category:"Celulares e Acessórios", price:1367.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_673144-MLA107399619292_032026-F.webp", affiliateUrl:"https://meli.la/1CjaJUW", sections:[] },
  { id:281, name:"Celular Xiaomi Redmi 15c 256gb 16gb Ram Cor Verde-claro", category:"Celulares e Acessórios", price:1799.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_616566-MLA110186731248_052026-F.webp", affiliateUrl:"https://meli.la/2Ha8Lik", sections:[] },
  { id:282, name:"Cabo Usb 2.0 Extensão 2 Metros Extensor Macho Fêmea Cor Preto", category:"Celulares e Acessórios", price:21.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_617196-MLB121519134996_122026-F.webp", affiliateUrl:"https://meli.la/1yPdgSj", sections:[] },
  { id:283, name:"Celular Xiaomi Redmi Note 12 4G 128GB 4GB ram Cor Azul", category:"Celulares e Acessórios", price:1094.99, originalPrice:1679.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_887317-MLA99412759902_112025-F.webp", affiliateUrl:"https://meli.la/1xWttvW", sections:[] },
  { id:284, name:"Celular 5G Smartphone GT50 Pro 12GB RAM 1024GB Armazenamento Dimensity 9200 3,5GHz", category:"Celulares e Acessórios", price:1889.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_975789-MLA118832547362_102026-F.webp", affiliateUrl:"https://meli.la/2mv3bbj", sections:[] },
  { id:285, name:"Smartphone 5G Pava8 Pro 16GB RAM 1TB ROM 1024GB Dimensity 9200 Octa Core Android 16", category:"Celulares e Acessórios", price:1889.90, originalPrice:3899.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_835337-MLA120473281315_102026-F.webp", affiliateUrl:"https://meli.la/1VvXEVi", sections:[] },
  { id:286, name:"Xiaomi Poco X8 Pro 512gb 12gb Ram Nfc 5g Global + Brindes", category:"Celulares e Acessórios", price:4154.90, originalPrice:5699.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_887711-MLB117219471282_102026-F-xiaomi-poco-x8-pro-512gb-12gb-ram-nfc-5g-global-brindes.webp", affiliateUrl:"https://meli.la/2XDtD1x", sections:[] },
  { id:287, name:"Kit 2 Pelicula 3d De Vidro Para iPhone Todos Os Modelos", category:"Celulares e Acessórios", price:19.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_937978-MLB115992803976_092026-F-kit-2-pelicula-3d-de-vidro-para-iphone-todos-os-modelos.webp", affiliateUrl:"https://meli.la/1rPUnvE", sections:[] },
  { id:288, name:"Alumínio Mesa Suporte Para Celular Ajustável Giratório 360°", category:"Celulares e Acessórios", price:29.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_681101-MLB107605654889_022026-F-aluminio-mesa-suporte-para-celular-ajustavel-giratorio-360.webp", affiliateUrl:"https://meli.la/1kYNB7w", sections:[] },
  { id:289, name:"Tela Frontal Lcd Touch Sem Aro Redmi 13c - Poco C65", category:"Celulares e Acessórios", price:64.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_610861-MLB113493198820_072026-F-tela-frontal-lcd-touch-sem-aro-redmi-13c-poco-c65.webp", affiliateUrl:"https://meli.la/2HdoExf", sections:[] },
  { id:290, name:"Capa Capinha Anti Shock Para iPhone Transparente Protetora", category:"Celulares e Acessórios", price:19.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_794372-MLB105252442113_012026-F-capa-capinha-anti-shock-para-iphone-transparente-protetora.webp", affiliateUrl:"https://meli.la/2QhQ7D9", sections:[] },
  { id:291, name:"Kit Teclado Mouse Bluetooth Magnético Para Tablet E Celular", category:"Celulares e Acessórios", price:56.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_984208-MLB112157568765_052026-F-kit-teclado-mouse-bluetooth-magnetico-para-tablet-e-celular.webp", affiliateUrl:"https://meli.la/28nj9Kq", sections:[] },
  { id:292, name:"Kit 10 Cabos Carregador Usb-a 1 Metro Tipo C Atacado Revenda", category:"Celulares e Acessórios", price:39.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_949398-MLB111200997383_052026-F-kit-10-cabos-carregador-usb-a-1-metro-tipo-c-atacado-revenda.webp", affiliateUrl:"https://meli.la/2h3EHDW", sections:[] },
  { id:293, name:"Cabo de carregamento rápido Baseus tipo C para tipo C 100w", category:"Celulares e Acessórios", price:51.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_847225-MLA95630359694_102025-F.webp", affiliateUrl:"https://meli.la/21EvTBq", sections:[] },
  { id:294, name:"Caneta Touch Tantsa Stylus Capacitiva Universal para iPad, Tablet e Celular ", category:"Celulares e Acessórios", price:29.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_962867-MLA116197632163_082026-F.webp", affiliateUrl:"https://meli.la/1QeZrVA", sections:[] },
  { id:295, name:"Cabo Usb Tipo C X Tipo-c Curto Pequeno 20 Cm Turbo Reforçado", category:"Celulares e Acessórios", price:19.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_873107-MLB108562838875_032026-F-cabo-usb-tipo-c-x-tipo-c-curto-pequeno-20-cm-turbo-reforcado.webp", affiliateUrl:"https://meli.la/2uGSYbt", sections:[] },
  { id:296, name:"Carregador Celular Samsung Galaxy S22+ S23 Ultra Cor Preto", category:"Celulares e Acessórios", price:123.90, originalPrice:164.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_923714-MLA114988667518_082026-F.webp", affiliateUrl:"https://meli.la/1yqUQ5X", sections:[] },
  { id:297, name:"Capa Capinha Anti Queda Para Motorola Moto G06 + Pelicula 3d", category:"Celulares e Acessórios", price:20.99, originalPrice:32.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_669394-MLB115298870567_072026-F-capa-capinha-anti-queda-para-motorola-moto-g06-pelicula-3d.webp", affiliateUrl:"https://meli.la/2pmu7Kn", sections:[] },
  { id:298, name:"Cabo USB-C Baseus Superior de 2m para Carregamento Turbo 100W Preto", category:"Celulares e Acessórios", price:51.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_696376-MLU75209653842_032024-F.webp", affiliateUrl:"https://meli.la/2Domdrm", sections:[] },
  { id:299, name:"Carregador de Parede i2GO 20W USB-C PD com Cabo de 1,5m Branco", category:"Celulares e Acessórios", price:78.90, originalPrice:119.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_918986-MLA99990364443_112025-F.webp", affiliateUrl:"https://meli.la/2GjvtG4", sections:[] },
  { id:300, name:"Notebook Acer Aspire Go 15 com Processador Intel Core i5 13ª Geração 8GB", category:"Informática", price:3677.90, originalPrice:5709.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_631355-MLA118072725823_092026-F.webp", affiliateUrl:"https://meli.la/1QXN9fi", sections:[] },
  { id:301, name:"Mouse USB Com Fio 1600 Dpi Alta Precisão Plug And Play Ergonômico", category:"Informática", price:20.90, originalPrice:29.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_624341-MLA110349319902_052026-F.webp", affiliateUrl:"https://meli.la/1VyC4Hf", sections:[] },
  { id:302, name:"Notebook VAIO FH15 Intel Core i7 - 13ª Gen RTX 3050 Linux - 32GB RAM", category:"Informática", price:7299.99, originalPrice:8999.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_859438-MLA121824637151_112026-F.webp", affiliateUrl:"https://meli.la/26sh2Gn", sections:[] },
  { id:303, name:"SSD Kingston A400 960GB 2.5 SATA III - SA400S37/960G", category:"Informática", price:1079.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_924923-MLA100064865781_122025-F.webp", affiliateUrl:"https://meli.la/31FzgKH", sections:[] },
  { id:304, name:"Kit 6 Tinta Compativel Epson L3250 L3150 T544 544/504 Refil", category:"Informática", price:30.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_842001-MLB119347497829_102026-F-kit-6-tinta-compativel-epson-l3250-l3150-t544-544504-refil.webp", affiliateUrl:"https://meli.la/1BnrhVm", sections:[] },
  { id:305, name:"Mouse Logitech M170 Sem Fio Wireless USB 2.4GHz Preto", category:"Informática", price:63.29, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_879402-MLA117149513925_092026-F.webp", affiliateUrl:"https://meli.la/1JUQXPy", sections:[] },
  { id:306, name:"Filamento Pla Lite Bambu Lab 1kg S/ Carretel Cor Bege Fosco", category:"Informática", price:109.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_617165-MLA106804723489_022026-F.webp", affiliateUrl:"", sections:[] },
  { id:307, name:"Mouse Pad Gamer Preto Liso Sem Estampa Pronta Entrega", category:"Informática", price:20.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_885820-MLB111305555980_052026-F-mouse-pad-gamer-preto-liso-sem-estampa-pronta-entrega.webp", affiliateUrl:"https://meli.la/21iz6xa", sections:[] },
  { id:308, name:"Cabo HDMI 5 Metros 8K 4K 60Hz 2.1 Dupla Blindagem Para Projetor Smart TV", category:"Informática", price:31.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_982260-MLA122813299013_112026-F.webp", affiliateUrl:"https://meli.la/2AG5zfN", sections:[] },
  { id:309, name:"Filamento Petg 1,75mm 1kg Para Impressora 3d Branco Ou Preto", category:"Informática", price:53.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_906130-MLB117708016986_102026-F-filamento-petg-175mm-1kg-para-impressora-3d-branco-ou-preto.webp", affiliateUrl:"https://meli.la/1WhkofJ", sections:[] },
  { id:310, name:"Impressora Termica Portatil Bluetooth 48mm para Etiquetas Recarregavel ", category:"Informática", price:69.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_729405-MLA113616068004_072026-F.webp", affiliateUrl:"https://meli.la/2RVTsPc", sections:[] },
  { id:311, name:"Placa Mãe Intel I3 I5 I I7 Hdmi/vga/ddr3 Socket 1155 Kp-h61k", category:"Informática", price:173.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_840015-MLA99501194892_112025-F.webp", affiliateUrl:"https://meli.la/1QxeSkS", sections:[] },
  { id:312, name:"Switch Tenda SG105 5 Portas Gigabit Ethernet 10/100/1000Mbps", category:"Informática", price:69.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_838620-MLA114915365650_082026-F.webp", affiliateUrl:"https://meli.la/2A8iMbz", sections:[] },
  { id:313, name:"Adaptador Hub TIPO-C 8 Em 1 Cabo Adaptador Macbook Computador Notebook", category:"Informática", price:31.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_989320-MLA121597623264_122026-F.webp", affiliateUrl:"https://meli.la/2D6chBA", sections:[] },
  { id:314, name:"Filamento Azul Premium 1kg Para Imprimir Peças Impressoras 3D Nacional Voolt3D", category:"Informática", price:109.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_904709-MLA116328919096_092026-F.webp", affiliateUrl:"https://meli.la/1j7zea9", sections:[] },
  { id:315, name:"Microsoft 3 6 5 Family 1 Ano + Kaspersky Premium (imediato)", category:"Informática", price:479.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_699202-MLB118964568805_102026-F-microsoft-3-6-5-family-1-ano-kaspersky-premium-imediato.webp", affiliateUrl:"https://meli.la/1LzMH2e", sections:[] },
  { id:316, name:"Teclado Intelbras Sem Fio Tsi1020", category:"Informática", price:89.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_742270-MLB116624748294_092026-F-teclado-intelbras-sem-fio-tsi1020.webp", affiliateUrl:"https://meli.la/1wYAsYy", sections:[] },
  { id:317, name:"Multifuncional Impressora Brother L5512 Dcp-l5512dn C/ Rede", category:"Informática", price:3039.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_696744-MLB93142723700_092025-F-multifuncional-impressora-brother-l5512-dcp-l5512dn-c-rede.webp", affiliateUrl:"https://meli.la/1WprnKG", sections:[] },
  { id:318, name:"Fonte Dell Vostro 270s Sff Inspiron 3647 E 660s 220w Bivolt", category:"Informática", price:214.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_899957-MLA99472714830_112025-F.webp", affiliateUrl:"https://meli.la/1hVNAUB", sections:[] },
  { id:319, name:"Notebook 2 em 1 Android 14 Tablet 6GB 256GB Tela 10,95 Touch WiFi 5G ", category:"Informática", price:1279.90, originalPrice:1729.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_919842-MLA118058741505_092026-F.webp", affiliateUrl:"https://meli.la/1gfrfdm", sections:[] },
  { id:320, name:"10 Lâmpada Led Econômica 9w=60w 6500k Philips Luz Branco-frio", category:"Casa e Decoração", price:44.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_650826-MLA98285727486_112025-F.webp", affiliateUrl:"https://meli.la/1WaVdG4", sections:[] },
  { id:321, name:"Capa Protetora Para Colchão Impermeável Ortobom Casal", category:"Casa e Decoração", price:74.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_958321-MLA99466405340_112025-F.webp", affiliateUrl:"https://meli.la/2kZoci5", sections:[] },
  { id:322, name:"Kit 2 Cobertor Mantinha Microfibra Casal Manta Macia Diversa", category:"Casa e Decoração", price:39.99, originalPrice:59.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_912450-MLB111332355913_052026-F-kit-2-cobertor-mantinha-microfibra-casal-manta-macia-diversa.webp", affiliateUrl:"https://meli.la/2Tny9PJ", sections:[] },
  { id:323, name:"Kit 2 Trava Porta Magnético Fixador Adesivo Prendedor Imã", category:"Casa e Decoração", price:21.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_938491-MLB114617642569_072026-F-kit-2-trava-porta-magnetico-fixador-adesivo-prendedor-im.webp", affiliateUrl:"https://meli.la/1Nt7jFa", sections:[] },
  { id:324, name:"Luminária Barra Led Sensor Movimento Recarregável Armário", category:"Casa e Decoração", price:36.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_690774-MLB103079448137_122025-F-luminaria-barra-led-sensor-movimento-recarregavel-armario.webp", affiliateUrl:"https://meli.la/2G2GnjT", sections:[] },
  { id:325, name:"Fita Led Cob 10 Metros Direto Na Rede 150w/ 320led Perfil Branco Quente", category:"Casa e Decoração", price:75.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_965711-MLA111025862804_052026-F.webp", affiliateUrl:"https://meli.la/1e82z5J", sections:[] },
  { id:326, name:"Kit Cabide De Madeira De Roupa Calça Adulto 100 Unidades Marfim", category:"Casa e Decoração", price:332.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_901161-MLA112073127818_062026-F.webp", affiliateUrl:"https://meli.la/1xmYwaD", sections:[] },
  { id:327, name:"Kit 4 Capas Protetoras de Travesseiro 50x70cm 300 Fios Fronhas Impermeáveis", category:"Casa e Decoração", price:59.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_830708-MLA121722861544_122026-F.webp", affiliateUrl:"https://meli.la/2gH59Gj", sections:[] },
  { id:328, name:"Varal De Parede Retratil Recohivel Inox 30 Metros Resistente", category:"Casa e Decoração", price:49.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_751957-MLB115475020319_082026-F-varal-de-parede-retratil-recohivel-inox-30-metros-resistente.webp", affiliateUrl:"https://meli.la/2ybLAjy", sections:[] },
  { id:329, name:"Sacos A Vácuo Kit 10 Unidades - Viagem Mala Avião Embalagem Com Bomba Reutilizável", category:"Casa e Decoração", price:49.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_643292-MLA121720239350_122026-F.webp", affiliateUrl:"https://meli.la/2eWhNB5", sections:[] },
  { id:330, name:"Kit 2 Luminaria Parede Externa Arandela 16 Focos 16w", category:"Casa e Decoração", price:56.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_791080-MLB114405029853_072026-F-kit-2-luminaria-parede-externa-arandela-16-focos-16w.webp", affiliateUrl:"https://meli.la/2oYBiVy", sections:[] },
  { id:331, name:"Ducha Higiênica Chuveirinho 100% Toda Metal Softinox Completa", category:"Casa e Decoração", price:78.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_668589-MLA118356712336_102026-F.webp", affiliateUrl:"https://meli.la/1i4FXR1", sections:[] },
  { id:332, name:"Conjunto Banheiro 4 Peças Tapete Felpudo Jogo Antiderrapante", category:"Casa e Decoração", price:37.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_799234-MLB116497849717_082026-F-conjunto-banheiro-4-pecas-tapete-felpudo-jogo-antiderrapante.webp", affiliateUrl:"https://meli.la/33ts8Mf", sections:[] },
  { id:333, name:"Kit 10x Luminaria Espeto Jardim Super Led Branco-quente 3000K", category:"Casa e Decoração", price:119.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_783182-MLA117666437977_092026-F.webp", affiliateUrl:"https://meli.la/1ffBEjV", sections:[] },
  { id:334, name:"Estrutura De Cama Metal Casal C/espaço De Armazenamen 400kg", category:"Casa e Decoração", price:285.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_889456-MLB98115665494_112025-F-estrutura-de-cama-metal-casal-cespaco-de-armazenamen-400kg.webp", affiliateUrl:"https://meli.la/34dcPv4", sections:[] },
  { id:335, name:"Piscina 1000L Retangular Botafogo Azul Aço Resistente PVC", category:"Casa e Decoração", price:246.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_700045-MLA95706686998_102025-F.webp", affiliateUrl:"https://meli.la/2rXADD2", sections:[] },
  { id:336, name:"Kit Cobre Leito Solteiro 2 Peças Colcha Dupla Face 200 Fios", category:"Casa e Decoração", price:49.99, originalPrice:89.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_873798-MLB121748401553_112026-F-kit-cobre-leito-solteiro-2-pecas-colcha-dupla-face-200-fios.webp", affiliateUrl:"https://meli.la/17juSdn", sections:[] },
  { id:337, name:"Kit 10 Refletor Led 200w Holofote Bivolt Prova Dágua Preto Branco-frio", category:"Casa e Decoração", price:194.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_878083-MLA111998213223_052026-F.webp", affiliateUrl:"https://meli.la/29hUWLm", sections:[] },
  { id:338, name:"Carrinho De Feira Dobrável Portátil Carga Capacidade 60 Kg", category:"Casa e Decoração", price:97.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_700207-MLB111952650379_052026-F-carrinho-de-feira-dobravel-portatil-carga-capacidade-60-kg.webp", affiliateUrl:"https://meli.la/2wRBUB1", sections:[] },
  { id:339, name:"Edredom Queen Percal 400 Fios Grosso Super Casal Hotel Size", category:"Casa e Decoração", price:136.90, originalPrice:177.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_778288-MLB95932913610_102025-F-edredom-queen-percal-400-fios-grosso-super-casal-hotel-size.webp", affiliateUrl:"https://meli.la/2GefYjJ", sections:[] },
  { id:340, name:"Câmera Tripla Inteligente Segurança Wifi 4k Ultra Definição Preto", category:"Casa e Decoração", price:268.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_747083-MLA94220760178_102025-F.webp", affiliateUrl:"https://meli.la/1xU11tJ", sections:[] },
  { id:341, name:"Melhores Travesseiro Anti Ronco E Apneia Ortopedico Cervical", category:"Casa e Decoração", price:148.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_993222-MLB122103273100_122026-F-melhores-travesseiro-anti-ronco-e-apneia-ortopedico-cervical.webp", affiliateUrl:"https://meli.la/2eDSuAv", sections:[] },
  { id:342, name:"4 Caixas Organizadora De Guarda Roupa Cesto Gaveta Dobrável", category:"Casa e Decoração", price:54.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_951394-MLB119865895733_102026-F-4-caixas-organizadora-de-guarda-roupa-cesto-gaveta-dobravel.webp", affiliateUrl:"https://meli.la/14wfNEV", sections:[] },
  { id:343, name:"Banqueta Alta Cozinha Bar Restaurante Area Lazer C/ Encosto", category:"Casa e Decoração", price:706.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_848938-MLA95657340098_102025-F.webp", affiliateUrl:"https://meli.la/2z9Ht1h", sections:[] },
  { id:344, name:"Fritadeira Sem Óleo Air Fryer 4l Mondial 1500W AFN-40-BFT", category:"Eletrodomésticos", price:284.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_848991-MLA99969870569_112025-F.webp", affiliateUrl:"https://meli.la/2PY2w9Y", sections:[] },
  { id:345, name:"Micro-ondas Consul 32L Cinza Espelhado 900W Menu Fácil CMS46AR", category:"Eletrodomésticos", price:569.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_770408-MLA118809263756_102026-F.webp", affiliateUrl:"https://meli.la/2aGYXq6", sections:[] },
  { id:346, name:"Ventilador Teto Arno Ultimate 3 Pás com Controle Remoto VX15", category:"Eletrodomésticos", price:659.90, originalPrice:799.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_627129-MLA99978530947_112025-F.webp", affiliateUrl:"https://meli.la/12o5dLh", sections:[] },
  { id:347, name:"Purificador De Água Ibbl E-due Prata 79073001", category:"Eletrodomésticos", price:569.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_620308-MLA99408879964_112025-F.webp", affiliateUrl:"https://meli.la/2hJxaNL", sections:[] },
  { id:348, name:"Ventilador Arno X-treme 9 Parede 40cm Ve9p 40 Cm Preto 220v", category:"Eletrodomésticos", price:399.90, originalPrice:509.90, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_996043-MLA99945687601_112025-F.webp", affiliateUrl:"https://meli.la/2J9ervT", sections:[] },
  { id:349, name:"Geladeira Consul Frost Free 377 Litros Duplex Branca - CRM44MB", category:"Eletrodomésticos", price:2919.99, originalPrice:3599.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_668481-MLA88056467579_072025-F.webp", affiliateUrl:"https://meli.la/2C29tSB", sections:[] },
  { id:350, name:"Top Puma Original Feminino Alta Sustentação Academia Fitness", category:"Esportes e Fitness", price:45.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_899152-MLB113410235826_072026-F-top-puma-original-feminino-alta-sustentacao-academia-fitness.webp", affiliateUrl:"https://meli.la/28iybEo", sections:[] },
  { id:351, name:"Caixa Termica Suv Cooler Com Alça 20 Litros Praia Pesca", category:"Esportes e Fitness", price:69.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_733302-MLA99505909882_112025-F.webp", affiliateUrl:"https://meli.la/1cJcZ7F", sections:[] },
  { id:352, name:"Colete Salva Vidas Pesca Flutuador Caiaque Piscina 70 A 110", category:"Esportes e Fitness", price:99.90, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_677145-MLB120814879169_112026-F-colete-salva-vidas-pesca-flutuador-caiaque-piscina-70-a-110.webp", affiliateUrl:"https://meli.la/1PTWWD1", sections:[] },
  { id:353, name:"Tênis Mizuno Esportivo Inspire 18 Macio Corrida", category:"Esportes e Fitness", price:139.99, originalPrice:349.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_838694-MLB119741453502_112026-F-tenis-mizuno-esportivo-inspire-18-macio-corrida.webp", affiliateUrl:"https://meli.la/24eXcxJ", sections:[] },
  { id:354, name:"Tênis Flyer Runner Mesh Feminino Puma", category:"Esportes e Fitness", price:199.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_745008-MLA107265285199_022026-F.webp", affiliateUrl:"https://meli.la/251qfpY", sections:[] },
  { id:355, name:"Bicicleta Aro 29 Krw Alumínio 24 Vel Freio A Disco Suspensão Dianteira ", category:"Esportes e Fitness", price:896.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_911462-MLA99488408692_112025-F.webp", affiliateUrl:"https://meli.la/24pnTsC", sections:[] },
  { id:356, name:"Kit 5 Camisetas Básicas Masculina Dry Fit Lisa Tradicional", category:"Esportes e Fitness", price:65.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_667671-MLB113518491353_062026-F-kit-5-camisetas-basicas-masculina-dry-fit-lisa-tradicional.webp", affiliateUrl:"https://meli.la/2YRoBSb", sections:[] },
  { id:357, name:"Kit Halteres 3 Em 1 Peso Musculação Até 20kg Ajustável", category:"Esportes e Fitness", price:289.99, originalPrice:429.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_736304-MLA84850918113_052025-F.webp", affiliateUrl:"https://meli.la/2qxZvh3", sections:[] },
  { id:358, name:"Kit Roda Abdominal Barra De Flexão Corda De Pular Exercício", category:"Esportes e Fitness", price:69.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_943722-MLB73001098741_112023-F-kit-roda-abdominal-barra-de-flexao-corda-de-pular-exercicio.webp", affiliateUrl:"https://meli.la/2Bnj2Xf", sections:[] },
  { id:359, name:"Bicicleta Aro 29 Ksw Xlt 100 24 Marchas Alumínio", category:"Esportes e Fitness", price:849.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_698816-MLA109600409566_042026-F.webp", affiliateUrl:"https://meli.la/2Wzq2HM", sections:[] },
  { id:360, name:"Caneca Xícara Personalizada Copo GTA 325ml | | Gamer | Presente para Fãs de Grand Theft Auto", category:"Ofertas e Promoções", price:27.90, originalPrice:42.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ld-mpwueir89x4w63.webp", affiliateUrl:"https://s.shopee.com.br/LpxAEvIRi", sections:[] },
  { id:361, name:"Suporte De Cabeça P/ Celular - Meudome", category:"Ofertas e Promoções", price:163.90, originalPrice:209.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ma-msu4hn6eq8li0e.webp", affiliateUrl:"https://s.shopee.com.br/5VY3JoIURu", sections:[] },
  { id:362, name:"Bolsa Feminina Com Alça Removível Novidade", category:"Ofertas e Promoções", price:34.90, originalPrice:72.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820mf-mwa53ixqosg331.webp", affiliateUrl:"https://s.shopee.com.br/4qIMWfabkG", sections:[] },
  { id:363, name:"Suporte Magnético Para Celular Rotação 360° Dobrável Uso Universal", category:"Ofertas e Promoções", price:18.99, originalPrice:34.99, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-822z2-mi0704h31erq3b.webp", affiliateUrl:"https://s.shopee.com.br/2BHbMlYuhB", sections:[] },
  { id:353, name:"Tênis Mizuno Esportivo Inspire 18 Macio Corrida", category:"Esportes e Fitness", price:139.99, originalPrice:349.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_838694-MLB119741453502_112026-F-tenis-mizuno-esportivo-inspire-18-macio-corrida.webp", affiliateUrl:"https://meli.la/24eXcxJ", sections:[] },
  { id:354, name:"Tênis Flyer Runner Mesh Feminino Puma", category:"Esportes e Fitness", price:199.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_745008-MLA107265285199_022026-F.webp", affiliateUrl:"https://meli.la/251qfpY", sections:[] },
  { id:355, name:"Bicicleta Aro 29 Krw Alumínio 24 Vel Freio A Disco Suspensão Dianteira ", category:"Esportes e Fitness", price:896.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_911462-MLA99488408692_112025-F.webp", affiliateUrl:"https://meli.la/24pnTsC", sections:[] },
  { id:356, name:"Kit 5 Camisetas Básicas Masculina Dry Fit Lisa Tradicional", category:"Esportes e Fitness", price:65.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_667671-MLB113518491353_062026-F-kit-5-camisetas-basicas-masculina-dry-fit-lisa-tradicional.webp", affiliateUrl:"https://meli.la/2YRoBSb", sections:[] },
  { id:357, name:"Kit Halteres 3 Em 1 Peso Musculação Até 20kg Ajustável", category:"Esportes e Fitness", price:289.99, originalPrice:429.99, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_736304-MLA84850918113_052025-F.webp", affiliateUrl:"https://meli.la/2qxZvh3", sections:[] },
  { id:358, name:"Kit Roda Abdominal Barra De Flexão Corda De Pular Exercício", category:"Esportes e Fitness", price:69.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_943722-MLB73001098741_112023-F-kit-roda-abdominal-barra-de-flexao-corda-de-pular-exercicio.webp", affiliateUrl:"https://meli.la/2Bnj2Xf", sections:[] },
  { id:359, name:"Bicicleta Aro 29 Ksw Xlt 100 24 Marchas Alumínio", category:"Esportes e Fitness", price:849.99, originalPrice:null, marketplace:"Mercado Livre", image:"https://http2.mlstatic.com/D_NQ_NP_2X_698816-MLA109600409566_042026-F.webp", affiliateUrl:"https://meli.la/2Wzq2HM", sections:[] },
  { id:360, name:"Caneca Xícara Personalizada Copo GTA 325ml | | Gamer | Presente para Fãs de Grand Theft Auto", category:"Ofertas e Promoções", price:27.90, originalPrice:42.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ld-mpwueir89x4w63.webp", affiliateUrl:"https://s.shopee.com.br/LpxAEvIRi", sections:[] },
  { id:361, name:"Suporte De Cabeça P/ Celular - Meudome", category:"Ofertas e Promoções", price:163.90, originalPrice:209.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820ma-msu4hn6eq8li0e.webp", affiliateUrl:"https://s.shopee.com.br/5VY3JoIURu", sections:[] },
  { id:362, name:"Bolsa Feminina Com Alça Removível Novidade", category:"Ofertas e Promoções", price:34.90, originalPrice:72.90, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/br-11134207-820mf-mwa53ixqosg331.webp", affiliateUrl:"https://s.shopee.com.br/4qIMWfabkG", sections:[] },
  { id:363, name:"Suporte Magnético Para Celular Rotação 360° Dobrável Uso Universal", category:"Ofertas e Promoções", price:18.99, originalPrice:34.99, marketplace:"Shopee", image:"https://down-bs-br.img.susercontent.com/sg-11134201-822z2-mi0704h31erq3b.webp", affiliateUrl:"https://s.shopee.com.br/2BHbMlYuhB", sections:[] },
  { id:364, name:"Módulo Automotivo Stetsom EX3000 3000W RMS Som Automotivo Digital 1, 2 ou 4 Ohms", category:"Automotivo", price:622.90, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-81ztc-mkibdjq95zi8ec.webp", affiliateUrl:"https://s.shopee.com.br/20yBsm2wxS", sections:[] },
  { id:365, name:"Antena Automotiva 6,0dB Rádio Veículo Automotivo Shark Tipo Barbatana Tubarão", category:"Automotivo", price:21.99, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-820lu-mukttg5fs9vm51.webp", affiliateUrl:"https://s.shopee.com.br/AUwk0Rrn4n", sections:[] },
  { id:366, name:"Cabo Flexível Tc Cobre 1,0mm² Rolo 25m Diversas Cores Automotivo", category:"Automotivo", price:54.90, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/sg-11134201-823oa-mp9om5l4czr6bf.webp", affiliateUrl:"https://s.shopee.com.br/6q3RdtER7J", sections:[] },
  { id:367, name:"Suporte Celular Banco Traseiro Regulável Porta Celular Automotivo", category:"Automotivo", price:15.99, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-820lz-mqo1h3w25ceb56.webp", affiliateUrl:"https://s.shopee.com.br/115ehEdUno", sections:[] },
  { id:368, name:"Stickers Cartela com 29 Adesivos para Carro e Som Automotivo | Estilo Exclusivo, Tuning", category:"Automotivo", price:27.90, originalPrice:38.90, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-7r98o-mavqdizautfzc5.webp", affiliateUrl:"https://s.shopee.com.br/AAJtcC1hdJ", sections:[] },
  { id:369, name:"Conjunto Tapete Automotivo 5 Peças, Personagens e Marcas", category:"Automotivo", price:149.90, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-7r98o-m0xb7us6vvi892.webp", affiliateUrl:"https://s.shopee.com.br/80FP2ILCOE", sections:[] },
  { id:370, name:"Carpete Com Resina Automotivo Forração Festa Caixa de Som Evento Carro 2m", category:"Automotivo", price:45.90, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/sg-11134201-824g0-me4l8yfnt7usc6.webp", affiliateUrl:"https://s.shopee.com.br/3g6PsOMww6", sections:[] },
  { id:371, name:"Alto Falante Porta Carro 5 Polegadas Flex 110WRMS", category:"Automotivo", price:139.99, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/sg-11134201-7rblp-m5oq3us30tz4e7.webp", affiliateUrl:"https://s.shopee.com.br/115ehaqC9w", sections:[] },
  { id:372, name:"Feltro Automotivo Assoalho Protetor Assoalho Térmica E Acústica Grosso Firme", category:"Automotivo", price:62.99, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-7r98o-lr36gkrjx1d076.webp", affiliateUrl:"https://s.shopee.com.br/60UKesQgGz", sections:[] },
  { id:373, name:"Courvin Uruguai Couro Sintético 1,4 x 50cm Automotivo Banco Academia Carro Moto", category:"Automotivo", price:53.90, originalPrice:null, marketplace:"Shopee", image:"https://down-zl-br.img.susercontent.com/br-11134207-7r98o-lstxhg4oxvln05.webp", affiliateUrl:"https://s.shopee.com.br/50bnTEThDM", sections:[] },
];

const state = {
  favorites: JSON.parse(localStorage.getItem("utillitudoFavorites") || "[]"),
  bag: JSON.parse(localStorage.getItem("utillitudoBag") || "[]"),
  category: "",
  query: ""
};
const money = value => value === "" || value === null || value === undefined
  ? ""
  : value.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
const discount = product => product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

// Validação simples para ajudar na configuração dos links afiliados.
const affiliateUrl = product => {
  if (!product.affiliateUrl || !/^https?:\/\//i.test(product.affiliateUrl)) {
    console.warn(`Produto "${product.name}" (ID ${product.id}) precisa de um affiliateUrl válido.`);
    return "#";
  }
  return product.affiliateUrl;
};
const isProductReady = product =>
  typeof product.name === "string" &&
  product.name.trim() !== "" &&
  typeof product.marketplace === "string" &&
  product.marketplace.trim() !== "" &&
  typeof product.image === "string" &&
  product.image.trim() !== "" &&
  Number.isFinite(product.price) &&
  (product.id === 31 || (typeof product.affiliateUrl === "string" && /^https?:\/\//i.test(product.affiliateUrl)));

function shareButtonMarkup(product) {
  return `<button class="share-btn" type="button" data-share-product="${product.id}" aria-label="Compartilhar produto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.8 10.3 6.4-3.6M8.8 13.7l6.4 3.6"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/></svg></button>`;
}

let shareToastTimer;
function showShareToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(shareToastTimer);
  shareToastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

async function copyAffiliateLink(url) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(url);
    return;
  }

  const input = document.createElement("textarea");
  input.value = url;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  let copied;
  try {
    copied = document.execCommand("copy");
  } finally {
    input.remove();
  }
  if (!copied) throw new Error("O navegador não conseguiu copiar o link.");
}

async function shareProduct(product) {
  const url = affiliateUrl(product);
  if (url === "#") {
    showShareToast("Link do produto indisponível.");
    return;
  }

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: product.name, text: product.name, url });
    } catch (error) {
      if (error?.name === "AbortError") return;
      console.error("Não foi possível compartilhar o produto.", error);
      showShareToast("Não foi possível compartilhar o produto.");
    }
    return;
  }

  try {
    await copyAffiliateLink(url);
    showShareToast("Link copiado!");
  } catch (error) {
    console.error("Não foi possível copiar o link do produto.", error);
    showShareToast("Não foi possível copiar o link.");
  }
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-share-product]");
  if (!button) return;

  event.preventDefault();
  event.stopPropagation();
  const product = products.find(item => item.id === Number(button.dataset.shareProduct));
  if (product) void shareProduct(product);
});

function updateSeoMetadata({ title, description, canonicalUrl, structuredData }) {
  document.title = title;

  const setMeta = (attribute, key, content) => {
    let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.content = content;
  };

  setMeta("name", "description", description);
  setMeta("name", "robots", "index,follow,max-image-preview:large");
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "UTILLITUDO");
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonicalUrl);
  setMeta("name", "twitter:card", "summary");

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  let schema = document.head.querySelector("#utillitudoPageSchema");
  if (!schema) {
    schema = document.createElement("script");
    schema.id = "utillitudoPageSchema";
    schema.type = "application/ld+json";
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify(structuredData).replace(/</g, "\\u003c");
}

function categoryProductCard(product) {
  const pct = discount(product);
  const isFavorite = state.favorites.includes(product.id);
  const productUrl = affiliateUrl(product);
  const productTarget = ' target="_blank" rel="sponsored noopener noreferrer"';
  return `<article class="product-card"><div class="product-card__image"><img src="${product.image}" alt="${product.name}" loading="lazy">${pct > 0 ? `<span class="discount-badge">-${pct}%</span>` : ""}${shareButtonMarkup(product)}<button class="favorite-btn ${isFavorite ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg></button></div><div class="product-card__body"><span class="marketplace">${product.marketplace}</span><h3 class="product-name">${product.name}</h3><div class="price-row">${product.originalPrice ? `<span class="old-price">${money(product.originalPrice)}</span>` : ""}<span class="price">${money(product.price)}</span></div><div class="product-card__actions"><a class="btn" href="${productUrl}"${productTarget}>Ver produto</a><button class="bag-add-btn ${state.bag.includes(product.id) ? "active" : ""}" type="button" data-bag="${product.id}">${state.bag.includes(product.id) ? "Na sacola ✓" : "Adicionar à sacola"}</button></div></div></article>`;
}

function initCategoryPage() {
  const categoryName = document.body.dataset.categoryPage;
  const category = categories.find(item => item.name === categoryName) || categories[0];
  const categoryUrl = `https://utillitudo.netlify.app/${location.pathname.split("/").pop()}`;
  const categoryDescription = `Descubra produtos de ${category.name} e ofertas selecionadas na UTILLITUDO. Confira opções de lojas online e acesse as ofertas disponíveis.`;
  const categoryProducts = products.filter(product => product.category === categoryName && isProductReady(product));
  updateSeoMetadata({
    title: `${category.name} | Ofertas e produtos selecionados | UTILLITUDO`,
    description: categoryDescription,
    canonicalUrl: categoryUrl,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name} | UTILLITUDO`,
      description: categoryDescription,
      url: categoryUrl,
      inLanguage: "pt-BR",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: categoryProducts.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name
        }))
      }
    }
  });

  document.body.innerHTML = `
    <header class="header">
      <div class="container header__main">
        <a class="logo" href="index.html"><span class="logo__mark">U</span><span>UTILLITUDO</span></a>
        <form class="search" onsubmit="event.preventDefault(); location.href='index.html?search=' + encodeURIComponent(this.querySelector('input').value)">
          <label class="sr-only" for="categorySearch">Pesquisar produtos</label>
          <input id="categorySearch" type="search" placeholder="Buscar produtos...">
          <button type="submit" aria-label="Pesquisar">⌕</button>
        </form>
      </div>
      <nav class="nav"><div class="container nav__inner"><a href="index.html">Início</a><a href="index.html#categorias">Todas as categorias</a><a href="ofertas-promocoes.html">Ofertas</a></div></nav>
    </header>
    <main class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Início</a><span>›</span><strong>${category.name}</strong></nav>
      <section class="category-hero" style="--category-image:url('${category.icon}')">
        <div><span class="section-kicker">CATEGORIA UTILLITUDO</span><h1>${category.name}</h1><p>Produtos selecionados da categoria ${category.name}.</p></div>
      </section>
      <section class="store-section">
        <div class="section-heading"><div><span class="section-kicker">NAVEGUE E DESCUBRA</span><h2>${category.name}</h2></div><span id="categoryCount"></span></div>
        <div class="toolbar" style="margin-bottom:20px"><span id="categoryResultCount"></span><label>Ordenar por <select id="categorySort"><option value="featured">Relevância</option><option value="priceAsc">Menor preço</option><option value="priceDesc">Maior preço</option><option value="discountDesc">Maior desconto</option></select></label></div>
        <div class="product-grid" id="categoryGrid"></div>
      </section>
    </main>
    <footer class="footer"><div class="container footer__bottom"><span>© 2026 UTILLITUDO. Todos os direitos reservados.</span><span>Alguns links podem gerar comissão, sem custo adicional ao comprador.</span></div></footer>
    <button class="back-to-top visible" type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Voltar ao topo">↑</button>
  `;

  function renderCategoryProducts() {
    let list = products.filter(product => product.category === categoryName && isProductReady(product));
    const sort = document.getElementById("categorySort").value;
    if (sort === "priceAsc") list.sort((a,b) => a.price - b.price);
    if (sort === "priceDesc") list.sort((a,b) => b.price - a.price);
    if (sort === "discountDesc") list.sort((a,b) => discount(b) - discount(a));
    document.getElementById("categoryGrid").innerHTML = list.length ? list.map(categoryProductCard).join("") : '<div class="empty-state"><h3>Em breve novos produtos desta categoria</h3></div>';
    document.getElementById("categoryResultCount").textContent = `${list.length} produto${list.length === 1 ? "" : "s"}`;
  }

  document.getElementById("categorySort").addEventListener("change", renderCategoryProducts);
  renderCategoryProducts();
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");
    if (button) {
      const id = Number(button.dataset.favorite);
      const index = state.favorites.indexOf(id);
      if (index >= 0) state.favorites.splice(index,1);
      else state.favorites.push(id);
      localStorage.setItem("utillitudoFavorites", JSON.stringify(state.favorites));
      renderCategoryProducts();
    }
  });
}

if (document.body?.dataset.categoryPage) {
  initCategoryPage();
} else {
  initIndexPage();
}

function initIndexPage() {

function heartIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>';
}

function productCard(product) {
  const pct = discount(product);
  const isFavorite = state.favorites.includes(product.id);
  return `
    <article class="product-card">
      <div class="product-card__image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${pct > 0 ? `<span class="discount-badge">-${pct}%</span>` : ""}
        ${shareButtonMarkup(product)}
        <button class="favorite-btn ${isFavorite ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}">${heartIcon()}</button>
      </div>
      <div class="product-card__body">
        <span class="marketplace">${product.marketplace}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="price-row">
          ${product.originalPrice ? `<span class="old-price">${money(product.originalPrice)}</span>` : ""}
          <span class="price">${money(product.price)}</span>
        </div>
        <div class="product-card__actions">
          <a class="btn" href="${affiliateUrl(product)}" target="_blank" rel="sponsored noopener noreferrer">Ver produto</a>
        </div>
      </div>
    </article>`;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = categories.map(category => `
    <button class="category-card" type="button" data-category="${category.name}">
      <span class="category-card__icon"><img src="${category.icon}" alt="" loading="lazy"></span>
      <span>${category.name}</span>
    </button>`).join("");
  document.getElementById("footerCategories").innerHTML = categories.slice(0,8).map(category =>
    `<li><a href="#categorias" data-footer-category="${category.name}">${category.name}</a></li>`).join("");
}

function renderSection(section, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = products.filter(product => isProductReady(product) && product.sections.includes(section)).slice(0,5).map(productCard).join("");
}

function applyFiltersAndSort() {
  let list = products.filter(isProductReady);
  if (state.category) list = list.filter(product => product.category === state.category);
  if (state.query) {
    const q = state.query.toLocaleLowerCase();
    list = list.filter(product => `${product.name} ${product.category} ${product.marketplace}`.toLocaleLowerCase().includes(q));
  }
  const sort = document.getElementById("sortSelect").value;
  if (sort === "priceAsc") list.sort((a,b) => a.price - b.price);
  if (sort === "priceDesc") list.sort((a,b) => b.price - a.price);
  if (sort === "discountDesc") list.sort((a,b) => discount(b) - discount(a));

  const active = Boolean(state.category || state.query);
  document.getElementById("searchResults").hidden = !active;
  document.querySelectorAll(".store-section").forEach(section => section.hidden = active);
  document.getElementById("resultCount").textContent = active ? `${list.length} produto${list.length === 1 ? "" : "s"} encontrado${list.length === 1 ? "" : "s"}` : "";
  document.getElementById("clearFilter").hidden = !active;
  document.getElementById("emptyState").hidden = list.length > 0;
  document.getElementById("resultsGrid").hidden = list.length === 0;
  document.getElementById("resultsGrid").innerHTML = list.map(productCard).join("");
  document.querySelectorAll(".category-card").forEach(card => card.classList.toggle("active", card.dataset.category === state.category));
  if (state.category) document.getElementById("resultsTitle").textContent = state.category;
  if (state.query) document.getElementById("resultsTitle").textContent = `Resultados para "${state.query}"`;
  updateFavoriteButtons();
}

function clearFilters() {
  state.category = "";
  state.query = "";
  document.getElementById("searchInput").value = "";
  applyFiltersAndSort();
  document.querySelectorAll(".store-section").forEach(section => section.hidden = false);
  document.getElementById("searchResults").hidden = true;
  document.getElementById("resultCount").textContent = "";
}

function toggleFavorite(id) {
  id = Number(id);
  const index = state.favorites.indexOf(id);
  if (index >= 0) state.favorites.splice(index,1);
  else state.favorites.push(id);
  localStorage.setItem("utillitudoFavorites", JSON.stringify(state.favorites));
  updateFavoriteButtons();
  renderFavorites();
  showToast(index >= 0 ? "Produto removido dos favoritos." : "Produto salvo nos favoritos.");
}

function updateFavoriteButtons() {
  document.getElementById("favoriteCount").textContent = state.favorites.length;
  document.querySelectorAll("[data-favorite]").forEach(button => {
    const active = state.favorites.includes(Number(button.dataset.favorite));
    button.classList.toggle("active", active);
    button.setAttribute("aria-label", active ? "Remover dos favoritos" : "Adicionar aos favoritos");
  });
}

function renderFavorites() {
  const content = document.getElementById("favoritesContent");
  if (!content) return;
  const favorites = products.filter(product => state.favorites.includes(product.id));
  if (!favorites.length) {
    content.innerHTML = '<div class="drawer-empty"><h3>Sua lista está vazia</h3><p>Toque no coração dos produtos para salvar aqui.</p></div>';
    return;
  }
  content.innerHTML = favorites.map(product => {
    const productUrl = affiliateUrl(product);
    return `
      <div class="favorite-item">
        <img src="${product.image}" alt="">
        <div>
          <strong>${product.name}</strong>
          <span>${money(product.price)}</span>
          ${productUrl !== "#" ? `<a class="favorite-item__buy" href="${productUrl}" target="_blank" rel="sponsored noopener noreferrer">Comprar no marketplace</a>` : ""}
        </div>
        <button type="button" data-remove-favorite="${product.id}" aria-label="Remover favorito">×</button>
      </div>`;
  }).join("");
}

function openFavorites() {
  renderFavorites();
  document.getElementById("favoritesDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById("favoritesDrawer").setAttribute("aria-hidden","false");
}

function closeFavorites() {
  document.getElementById("favoritesDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("favoritesDrawer").setAttribute("aria-hidden","true");
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

// Banner carousel
let heroIndex = 0;
let heroTimer;
const heroSlides = [...document.querySelectorAll(".hero__slide")];
function showHero(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide,i) => slide.classList.toggle("active", i === heroIndex));
  document.querySelectorAll("#heroDots button").forEach((dot,i) => dot.classList.toggle("active", i === heroIndex));
}
function resetHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => showHero(heroIndex + 1), 6000);
}
function initHero() {
  const dots = document.getElementById("heroDots");
  dots.innerHTML = heroSlides.map((_,i) => `<button type="button" class="${i===0?"active":""}" aria-label="Banner ${i+1}" data-slide="${i}"></button>`).join("");
  dots.addEventListener("click", event => {
    if (event.target.dataset.slide) { showHero(Number(event.target.dataset.slide)); resetHeroTimer(); }
  });
  document.getElementById("heroPrev").addEventListener("click", () => { showHero(heroIndex - 1); resetHeroTimer(); });
  document.getElementById("heroNext").addEventListener("click", () => { showHero(heroIndex + 1); resetHeroTimer(); });
  resetHeroTimer();
}

document.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
  const removeButton = event.target.closest("[data-remove-favorite]");
  if (removeButton) toggleFavorite(removeButton.dataset.removeFavorite);
  const categoryCard = event.target.closest("[data-category]");
  if (categoryCard) {
    const slugs = {
      "Eletrônicos":"eletronicos","Celulares e Acessórios":"celulares-acessorios","Informática":"informatica","Casa e Decoração":"casa-decoracao","Cozinha e Utensílios":"cozinha-utensilios","Eletrodomésticos":"eletrodomesticos","Moda Feminina":"moda-feminina","Moda Masculina":"moda-masculina","Beleza e Cuidados Pessoais":"beleza-cuidados","Saúde e Bem-estar":"saude-bem-estar","Esportes e Fitness":"esportes-fitness","Ferramentas e Construção":"ferramentas-construcao","Automotivo":"automotivo","Brinquedos e Jogos":"brinquedos-jogos","Bebês e Crianças":"bebes-criancas","Pet Shop":"pet-shop","Papelaria e Escritório":"papelaria-escritorio","Jardim e Lazer":"jardim-lazer","Acessórios e Utilidades":"acessorios-utilidades","Ofertas e Promoções":"ofertas-promocoes"
    };
    location.href = `${slugs[categoryCard.dataset.category]}.html`;
  }
  const footerCategory = event.target.closest("[data-footer-category]");
  if (footerCategory) {
    const slugs = {
      "Eletrônicos":"eletronicos","Celulares e Acessórios":"celulares-acessorios","Informática":"informatica","Casa e Decoração":"casa-decoracao","Cozinha e Utensílios":"cozinha-utensilios","Eletrodomésticos":"eletrodomesticos","Moda Feminina":"moda-feminina","Moda Masculina":"moda-masculina","Beleza e Cuidados Pessoais":"beleza-cuidados","Saúde e Bem-estar":"saude-bem-estar","Esportes e Fitness":"esportes-fitness","Ferramentas e Construção":"ferramentas-construcao","Automotivo":"automotivo","Brinquedos e Jogos":"brinquedos-jogos","Bebês e Crianças":"bebes-criancas","Pet Shop":"pet-shop","Papelaria e Escritório":"papelaria-escritorio","Jardim e Lazer":"jardim-lazer","Acessórios e Utilidades":"acessorios-utilidades","Ofertas e Promoções":"ofertas-promocoes"
    };
    location.href = `${slugs[footerCategory.dataset.footerCategory]}.html`;
  }
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  state.query = document.getElementById("searchInput").value.trim();
  state.category = "";
  applyFiltersAndSort();
  if (state.query) document.getElementById("searchResults").scrollIntoView({ behavior:"smooth", block:"start" });
});

document.getElementById("searchInput").addEventListener("input", event => {
  if (!event.target.value) {
    state.query = "";
    if (!state.category) clearFilters();
  }
});
document.getElementById("sortSelect").addEventListener("change", applyFiltersAndSort);
document.getElementById("clearFilter").addEventListener("click", clearFilters);
document.getElementById("favoritesBtn").addEventListener("click", openFavorites);
document.getElementById("closeFavorites").addEventListener("click", closeFavorites);
document.getElementById("drawerBackdrop").addEventListener("click", closeFavorites);

const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const open = document.getElementById("mainNav").classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.getElementById("allCategoriesBtn").addEventListener("click", () => {
  document.getElementById("categorias").scrollIntoView({ behavior:"smooth" });
  if (window.innerWidth <= 800) document.getElementById("mainNav").classList.remove("open");
});

document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  if (window.innerWidth <= 800) document.getElementById("mainNav").classList.remove("open");
}));

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 600), { passive:true });
backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeFavorites();
});

renderCategories();
renderSection("featured","featuredGrid");
updateFavoriteButtons();
renderFavorites();
initHero();
const initialSearch = new URLSearchParams(location.search).get("search")?.trim();
if (initialSearch) {
  document.getElementById("searchInput").value = initialSearch;
  state.query = initialSearch;
  applyFiltersAndSort();
  document.getElementById("searchResults").scrollIntoView({ behavior:"smooth", block:"start" });
}
}
