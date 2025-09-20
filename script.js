function crypto(password) {
  const resultSplit = password.split('');
  const resultReverse = resultSplit.reverse();
  const massiv = resultReverse.splice(-4, 4);
  const element1 = resultReverse.slice(1, 2).join('');
  const element2 = resultReverse.slice(2, 3).join('');
  resultReverse[1] = element2;
  resultReverse[2] = element1;
  const cryptoPassword = massiv.concat(resultReverse).join('');
  return cryptoPassword;
}

const cryptoPassword = crypto('password');


console.log(`Зашифрованный пароль - ${cryptoPassword}`);

function check(checkPassword, password) {
  const oldPass = checkPassword.split('');
  const massiv = oldPass.splice(-4, 4);
  const element1 = massiv.slice(1, 2).join('');
  const element2 = massiv.slice(2, 3).join('');
  massiv[1] = element2;
  massiv[2] = element1;

  const checkedPassword = massiv.concat(oldPass).reverse().join('');
  const isChecked = checkedPassword === password ? true : false;
  console.log(isChecked);
  return isChecked;
}

check('ssapdorw', 'password');
check('ssapdorw', 'wrong');