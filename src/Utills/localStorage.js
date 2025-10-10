export const loadApps = () => {
  try {
    const data = localStorage.getItem("installed");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log(err);
  }
};

export const updateApps = (app) => {
  const apps = loadApps();

  try {
    const isDuplicate = apps.some((a) => a.id === app.id);
    if (isDuplicate) return alert("This apps already Installed");

    const updatedApps = [...apps, app];
    localStorage.setItem("installed", JSON.stringify(updatedApps));
  } catch (err) {
    console.log(err);
  }
};

export const romeveFromInstall = (id) => {
  const apps = loadApps();
  try {
    const updatedApps = apps.filter((p) => p.id !== id);
    localStorage.setItem("installed", JSON.stringify(updatedApps));
  } catch (err) {
    console.log(err);
  }
};
export const buttonCtl = (app) => {
  try {
    const appe = localStorage.getItem("installed");
    const appes = JSON.parse(appe)
    const bppe = appes.some((a) => a.id === app.id);
    return bppe
  } catch (err) {
    console.log(err);
  }
};
