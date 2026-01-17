import { Zap, Droplets, Flame, Activity } from "lucide-react";
import EnergyCard from "@/components/dashboard/EnergyCard";
import ConsumptionChart from "@/components/dashboard/ConsumptionChart";
import ConsumptionAlert from "@/components/dashboard/ConsumptionAlert";
import { currentConsumption, monthlyData, weeklyData, alerts } from "@/data/mockData";

const Index = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-muted-foreground text-lg">
          👋 Bienvenue ! Voici un aperçu de votre consommation énergétique aujourd'hui.
        </p>
      </div>

      {/* Energy Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <EnergyCard
          title="Consommation totale"
          value={currentConsumption.total.value}
          unit={currentConsumption.total.unit}
          icon={Activity}
          trend={currentConsumption.total.trend}
          variant="total"
          delay={0}
        />
        <EnergyCard
          title="Électricité"
          value={currentConsumption.electricity.value}
          unit={currentConsumption.electricity.unit}
          icon={Zap}
          trend={currentConsumption.electricity.trend}
          variant="electricity"
          delay={0.1}
        />
        <EnergyCard
          title="Eau"
          value={currentConsumption.water.value}
          unit={currentConsumption.water.unit}
          icon={Droplets}
          trend={currentConsumption.water.trend}
          variant="water"
          delay={0.2}
        />
        <EnergyCard
          title="Gaz"
          value={currentConsumption.gas.value}
          unit={currentConsumption.gas.unit}
          icon={Flame}
          trend={currentConsumption.gas.trend}
          variant="gas"
          delay={0.3}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConsumptionChart
          data={monthlyData}
          type="area"
          title="Évolution annuelle"
          subtitle="Consommation mensuelle sur l'année"
        />
        <ConsumptionChart
          data={weeklyData}
          type="bar"
          title="Semaine en cours"
          subtitle="Consommation quotidienne"
        />
      </div>

      {/* Alerts Section */}
      <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          Alertes et notifications
        </h3>
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <ConsumptionAlert
              key={index}
              type={alert.type}
              title={alert.title}
              message={alert.message}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
