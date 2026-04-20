const nodemailer = require('nodemailer');

// On créera un compte Ethereal de test lors de la première initialisation
let transporter;

nodemailer.createTestAccount((err, account) => {
    if (err) {
        console.error('Failed to create a testing account. ' + err.message);
        return process.exit(1);
    }

    console.log('Credentials obtained, listening for Mails...');

    // Le transport SMTP est créé en utilisant les compte Ethereal gratuits
    transporter = nodemailer.createTransport({
        host: account.smtp.host,
        port: account.smtp.port,
        secure: account.smtp.secure,
        auth: {
            user: account.user,
            pass: account.pass
        }
    });
});

const sendBookingEmail = async (clientEmail, prenom, nom, carName, startDate, endDate) => {
    if (!transporter) {
      console.log('Mailer is not ready yet');
      return;
    }

    try {
        let message = {
            from: '"Easy Loc Service" <contact@easyloc.com>',
            to: clientEmail,
            subject: `Confirmation de réservation - ${carName}`,
            text: `Bonjour ${prenom} ${nom},\n\nVotre réservation pour la ${carName} a été confirmée !\n\nDates : du ${startDate} au ${endDate}\n\nMerci d'avoir choisi Easy Loc Service.`,
            html: `
              <div style="font-family: sans-serif; padding: 20px;">
                <h2 style="color: #F5A623;">Easy Loc Service</h2>
                <h3>Confirmation de réservation</h3>
                <p>Bonjour <strong>${prenom} ${nom}</strong>,</p>
                <p>Votre réservation a été validée avec succès.</p>
                <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px;">
                   <p><strong>Véhicule :</strong> ${carName}</p>
                   <p><strong>Début :</strong> ${startDate}</p>
                   <p><strong>Fin :</strong> ${endDate}</p>
                </div>
                <p style="margin-top: 20px;">L'équipe Easy Loc Service vous remercie pour votre confiance.</p>
                <p><small style="color: grey;">Ceci est un test réalisé via Ethereal.</small></p>
              </div>
            `
        };

        let info = await transporter.sendMail(message);

        console.log('----------------------------------------------------');
        console.log('✅ Message sent: %s', info.messageId);
        // Cet URL affichera l'email généré exactement comme le client le verrait
        console.log('👀 Preview URL: %s', nodemailer.getTestMessageUrl(info));
        console.log('----------------------------------------------------');

    } catch (error) {
        console.error('Error sending email', error);
    }
};

module.exports = {
  sendBookingEmail
};
