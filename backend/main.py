from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import datetime

app = FastAPI(title="TerraLogic AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class Sensors(BaseModel):
    optical_ndvi: float
    sar_agb: float
    era5_moisture: float
    era5_temp: float

class BayesianEstimation(BaseModel):
    co2_sequestrated_tons: float
    uncertainty_margin_tons: float
    confidence_interval_percent: float

class TelemetryResponse(BaseModel):
    parcel_id: str
    timestamp: str
    sensors: Sensors
    bayesian_estimation: BayesianEstimation

class Anomaly(BaseModel):
    type: str
    value: float
    status: str

class AuditStatusResponse(BaseModel):
    parcel_id: str
    last_verified_at: str
    temporal_freshness_days: int
    biodiversity_entropy: float
    fraud_probability: float
    anomalies: List[Anomaly]

class ProofOfLifeMetadata(BaseModel):
    gps_lat: float
    gps_lng: float
    timestamp: str

class ProofOfLifeRequest(BaseModel):
    media_url: str
    metadata: ProofOfLifeMetadata

class ProofOfLifeResponse(BaseModel):
    status: str
    agent_job_id: str
    message: str

# Endpoints

@app.get("/api/v1/parcels/{parcel_id}/telemetry", response_model=TelemetryResponse)
def get_telemetry(parcel_id: str):
    return TelemetryResponse(
        parcel_id=parcel_id,
        timestamp=datetime.datetime.utcnow().isoformat() + "Z",
        sensors=Sensors(
            optical_ndvi=0.82,
            sar_agb=142.5,
            era5_moisture=0.35,
            era5_temp=24.2
        ),
        bayesian_estimation=BayesianEstimation(
            co2_sequestrated_tons=450.0,
            uncertainty_margin_tons=0.5,
            confidence_interval_percent=95.0
        )
    )

@app.get("/api/v1/parcels/{parcel_id}/audit-status", response_model=AuditStatusResponse)
def get_audit_status(parcel_id: str):
    return AuditStatusResponse(
        parcel_id=parcel_id,
        last_verified_at=(datetime.datetime.utcnow() - datetime.timedelta(days=2)).isoformat() + "Z",
        temporal_freshness_days=2,
        biodiversity_entropy=0.85,
        fraud_probability=0.01,
        anomalies=[]
    )

@app.post("/api/v1/parcels/{parcel_id}/proof-of-life", response_model=ProofOfLifeResponse)
def upload_proof_of_life(parcel_id: str, request: ProofOfLifeRequest):
    return ProofOfLifeResponse(
        status="ACCEPTED",
        agent_job_id="job_8f29c4ba",
        message="Verification query initiated via Bhashini."
    )

@app.get("/api/v1/parcels/{parcel_id}/spatial-mask")
def get_spatial_mask(parcel_id: str):
    # Mocking a U-Net / SAM GeoJSON mask
    return {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "properties": {
            "biomass_height": 15,
            "health_score": 8.4
          },
          "geometry": {
            "type": "Polygon",
            "coordinates": [
              [
                [-60.0, -10.0],
                [-59.9, -10.0],
                [-59.9, -10.1],
                [-60.0, -10.1],
                [-60.0, -10.0]
              ]
            ]
          }
        }
      ]
    }
