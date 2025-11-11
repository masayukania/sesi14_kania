import { expect } from 'chai';

describe('Sesi 14 - Tugas Appium Automation Kania', () => {

  it('1️⃣ Aplikasi berhasil terbuka dan tab "App" tersedia', async () => {
    const activity = await driver.getCurrentActivity();
    console.log('Current Activity:', activity);
    expect(activity).to.include('ApiDemos');

    const appTab = await $(`//android.widget.TextView[@content-desc="App"]`);
    const isDisplayed = await appTab.isDisplayed();
    expect(isDisplayed).to.be.true;
  });

  it('2️⃣ Klik "App" lalu pastikan tab "Alert Dialogs" tersedia', async () => {
    const appTab = await $(`//android.widget.TextView[@content-desc="App"]`);
    await appTab.click();

    const alertDialogsTab = await $(`//android.widget.TextView[@content-desc="Alert Dialogs"]`);
    const isDisplayed = await alertDialogsTab.isDisplayed();
    expect(isDisplayed).to.be.true;
  });

  it('3️⃣ Klik "Alert Dialogs" lalu pastikan tab "Text Entry dialog" tersedia', async () => {
    const alertDialogsTab = await $(`//android.widget.TextView[@content-desc="Alert Dialogs"]`);
    await alertDialogsTab.click();

    const textEntryTab = await $(`//android.widget.Button[@content-desc="Text Entry dialog"]`);
    const isDisplayed = await textEntryTab.isDisplayed();
    expect(isDisplayed).to.be.true;
  });

  it('4️⃣ Klik "Text Entry dialog", isi field Name & Password, lalu klik OK', async () => {
  const textEntryTab = await $(`//android.widget.Button[@content-desc="Text Entry dialog"]`);
  await textEntryTab.click();

  // Tunggu popup muncul
  const popup = await $(`/hierarchy/android.widget.FrameLayout`);
  await popup.waitForDisplayed({ timeout: 5000 });

  // Lokator dari hasil inspect kamu 
  const nameField = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]`);
  const passwordField = await $(`//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]`);
  const okButton = await $(`//android.widget.Button[@resource-id="android:id/button1"]`);

  // Isi field
  await nameField.setValue('tes1');
  await passwordField.setValue('123');

  // ✅ Validasi field terisi benar
  const nameValue = await nameField.getText();
  const passwordValue = await passwordField.getText();

  expect(nameValue).to.equal('tes1');
  expect(passwordValue.length).to.be.greaterThan(0); // password masked tapi terisi

  // Klik tombol OK
  await okButton.click();

  // ✅ Pastikan popup tertutup dan tombol muncul lagi
  await textEntryTab.waitForDisplayed({ timeout: 5000 });
  expect(await textEntryTab.isDisplayed()).to.be.true;
});

  it('5️⃣ Pastikan kembali tombol "Text Entry dialog" muncul setelah klik OK', async () => {
  // ✅ Tunggu sebentar biar popup beneran hilang
  await driver.pause(1000);

  // ✅ Ambil ulang tombol (bukan pakai yang lama)
  const textEntryTab = await $(`//android.widget.Button[@content-desc="Text Entry dialog"]`);

  // ✅ Tunggu sampai elemen benar-benar muncul
  await textEntryTab.waitForDisplayed({ timeout: 5000 });

  // ✅ Assertion
  const isDisplayed = await textEntryTab.isDisplayed();
  expect(isDisplayed).to.be.true;
});
})