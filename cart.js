const cart = {}; // 品名: { price, qty }
const $ = id => document.getElementById(id);

function render() {
  $('list').textContent = '';
  let total = 0, count = 0;
  for (const [name, item] of Object.entries(cart)) {
    total += item.price * item.qty;
    count += item.qty;
    const row = document.createElement('div');
    row.className = 'row';
    const label = document.createElement('span');
    label.textContent = `${name} × ${item.qty}　$${item.price * item.qty}`;
    row.append(label);
    for (const [text, step] of [['−', -1], ['＋', 1]]) {
      const button = document.createElement('button');
      button.textContent = text;
      button.onclick = () => change(name, item.price, step);
      row.append(button);
    }
    $('list').append(row);
  }
  if (!count) $('list').textContent = '還沒有餐點，快去挑一個吧！';
  $('total').textContent = total;
  $('count').textContent = count;
}

function change(name, price, step) {
  cart[name] ??= { price, qty: 0 };
  cart[name].qty += step;
  if (cart[name].qty <= 0) delete cart[name];
  $('msg').textContent = '';
  render();
}

document.querySelectorAll('.add').forEach(button => {
  button.onclick = () => {
    const li = button.closest('li');
    const name = li.querySelector('a').firstChild.textContent.trim();
    const price = Number(li.querySelector('b').textContent.replace('$', ''));
    change(name, price, 1);
    $('badge').classList.remove('bump');
    $('badge').offsetWidth; // 讓動畫可以重播
    $('badge').classList.add('bump');
  };
});

$('pay').onclick = () => {
  const total = $('total').textContent;
  if (total === '0') {
    $('msg').textContent = '購物車是空的，請先加入餐點。';
    return;
  }
  const way = document.querySelector('input[name="payway"]:checked');
  if (!way) {
    $('msg').textContent = '請先選擇付款方式。';
    return;
  }
  for (const name in cart) delete cart[name];
  render();
  $('msg').textContent = `🎉 結帳完成（示範），${way.value}，金額 $${total}`;
};

render();

// 食材視窗：開關時不改網址，畫面就不會跳動
document.querySelectorAll('a[href^="#d"]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    document.querySelector(link.getAttribute('href')).classList.add('open');
  };
});
document.querySelectorAll('.pop .btn').forEach(button => {
  button.onclick = event => {
    event.preventDefault();
    button.closest('.pop').classList.remove('open');
  };
});