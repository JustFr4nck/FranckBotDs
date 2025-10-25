const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const arr = [
    "Ciao Fratello!",
    "Benvenuto bro",
    "Sei molto crazy",
    "Ma te sei il GOAT",
    "INCREDIBILE!!!, sei un grande",
    "Ti do lo straaaaaaaaaaaaaa benvenuto!",
    "eheheh te ne sai!",
    "Ecco a te il miglior server DS!"
]

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.once('ready', async () => {
    console.log('Bot is Online!!!');


    if(!client.application?.owner) {
        await client.application?.fetch();
    }
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'saluta') {
        await interaction.reply(salutaUtente());
    }
});

client.on('messageCreate', async (message) => {
    if (!client.application?.owner) {
        await client.application?.fetch();
    }

    
    if(message.content.toLowerCase() === '!newcommand' && message.author.id === client.application.owner.id){
        const data = {
            name: 'saluta',
            description: 'Il bot ti saluta'
        };

        
        const guild = client.guilds.cache.get(process.env.MY_DISCORD_ID);
        if (!guild) return console.log('Guild not found! check MY_DISCORD_ID');

        const command = await guild.commands.create(data);
        console.log('Command created:', command.name);
        await message.reply('/saluta created!!!');
    }
});

function salutaUtente(){

    return arr[Math.floor(Math.random() * arr.length)];

}

client.login(process.env.TOKEN);