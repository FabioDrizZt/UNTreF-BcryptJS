const bcryptjs = require('bcryptjs');
process.loadEnvFile();

async function hashPassword(password) {
  return await bcryptjs.hash(password, +(process.env.SALT_ROUNDS));
}

async function checkPassword(password, contraseña) {
  const resultado = await bcryptjs.compare(password, contraseña);
  console.log({ resultado });
}

hashPassword('Mi-passw0rd-#alg0+s3gur0')
  .then((contraseña) => {
    console.log({ contraseña });
    checkPassword('Mi-passw0rd-#alg0+s3gur0', contraseña)
  })
  .catch((err) => {
    console.log({ err });
  });

checkPassword('Mi-passw0rd-#alg0+s3gur0', '$2b$14$rz2brrtOwG662blpJt.loeEu6E2lZv32fc9fcVd.dMnI.Ssz7Wy7a')

checkPassword('Mi-passw0rd-#alg0+s3gur0', '$2b$14$BpXohEOFgVygrt6ydEn45OLeMsBtS9.z0DXQttFQE37dgKnjlYe6y')
