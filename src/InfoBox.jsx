import Card from '@mui/material/Card'; 
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function InfoBox({ info }) {
     const INIT_URL="https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1000&auto=format&fit=crop";
     const HOT_IMAGE_URL="https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?q=80&w=1000&auto=format&fit=crop";
     const COLD_IMAGE_URL="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?q=80&w=1000&auto=format&fit=crop";
     const RAIN_IMAGE_URL="https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1000&auto=format&fit=crop";
     const SNOW_IMAGE_URL="https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1000&auto=format&fit=crop";
     const CLOUD_IMAGE_URL="https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1000&auto=format&fit=crop";
     const SUNNY_IMAGE_URL="https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=1000&auto=format&fit=crop";
     const STORM_IMAGE_URL="https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?q=80&w=1000&auto=format&fit=crop";
     const FOG_IMAGE_URL="https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?q=80&w=1000&auto=format&fit=crop";
     const WIND_IMAGE_URL="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1000&auto=format&fit=crop";
     const NIGHT_IMAGE_URL="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1000&auto=format&fit=crop";
   
     let imageUrl=INIT_URL;

        if(info.weather.toLowerCase().includes("rain"))
        {
        imageUrl=RAIN_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("cloud"))
        {
        imageUrl=CLOUD_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("clear"))
        {
        imageUrl=SUNNY_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("snow"))
        {
        imageUrl=SNOW_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("storm"))
        {
        imageUrl=STORM_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("thunder"))
        {
        imageUrl=STORM_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("fog"))
        {
        imageUrl=FOG_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("mist"))
        {
        imageUrl=FOG_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("haze"))
        {
        imageUrl=FOG_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("wind"))
        {
        imageUrl=WIND_IMAGE_URL;
        }
        else if(info.weather.toLowerCase().includes("night"))
        {
        imageUrl=NIGHT_IMAGE_URL;
        }
        else if(info.humidity>80)
        {
        imageUrl=RAIN_IMAGE_URL;
        }
        else if(info.temp>30)
        {
        imageUrl=HOT_IMAGE_URL;
        }
        else if(info.temp<10)
        {
        imageUrl=COLD_IMAGE_URL;
        }
    return (
       <div className="InfoBox" style={{display:'flex',flexDirection:'column',alignItems:'center',marginTop:'20px',padding:'10px'}}>
            
            <Card sx={{width:"90%",maxWidth:345}}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={imageUrl}
                    title="weather image"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} - <i>{info.weather}</i>
                    </Typography>
                    
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>Temperature: {info.temp}&deg;C</p>
                        <p>Humidity: {info.humidity}%</p>
                        <p>Min Temp: {info.tempMin}&deg;C</p>
                        <p>Max Temp: {info.tempMax}&deg;C</p>
                        <p>The weather feels like <i>{info.feelsLike}&deg;C</i></p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    );
}