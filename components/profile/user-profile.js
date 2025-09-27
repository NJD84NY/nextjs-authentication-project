import { useState } from 'react';

import ProfileForm from './profile-form';
import classes from './user-profile.module.css';

function UserProfile() {
  const [error, setError] = useState();
  const [password, setPassword] = useState();
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   getSession().then((session) => {
  //     if (!session) {
  //       window.location.href = '/auth';
  //     } else {
  //       setIsLoading(false);
  //     }
  //   });
  // }, []);

  // if (isLoading) {
  //   return <p className={classes.profile}>Loading...</p>;
  // }

  async function changePasswordHandler(passwordData) {
    const response = await fetch('/api/user/change-password', {
      method: 'PATCH',
      body: JSON.stringify(passwordData),
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      const data = await response.json();

      console.log(data);

      setError(data.message || 'Something went wrong!');
      return;
    }

    setError(null);

    if (response.ok) {
      const data = await response.json();
      console.log(data);

      setPassword(data.message);
    }
  }

  return (
    <section className={classes.profile}>
      <h1>Your User Profile</h1>
      {error && <p className={classes.error}>{error}</p>}
      <ProfileForm onChangePassword={changePasswordHandler} />
      {password && <p className={classes.success}>{password}</p>}
    </section>
  );
}

export default UserProfile;
