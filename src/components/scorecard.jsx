import React from "react"
import MarqueeText from "./MarqueeText.tsx"
import STRINGS from "../globals/strings.jsx"
import IMAGES from "../globals/images.jsx"

function Scorecard({ matchData, selectedTeam, activeLink, handleLinkClick, formatOutInfo, openPopup }) {
	
	// console.log("Scorecard matchData:", JSON.stringify(matchData, null, 2));
	// console.log("Scorecard selectedTeam:", selectedTeam);
	// console.log("Scorecard activeLink:", activeLink);
  
	// if (!matchData || !matchData.team1 || !matchData.team2) {
	//   console.error("Invalid matchData structure:", matchData);
	//   return <div style={{ textAlign: "center", color: "red" }}>Loading or no data available</div>;
	// }
  
	// const team1 = matchData.team1;
	// const team2 = matchData.team2;
  
	// console.log("Friends United Bowling:", JSON.stringify(team1.bowling, null, 2));
	// console.log("Hunting Birds Bowling:", JSON.stringify(team2.bowling, null, 2));
  
	// // Filter out bowlers with single-character names
	// const bowlingData = selectedTeam === team1.team_name
	//   ? team1.bowling.filter(player => player.bowler_name && player.bowler_name.trim().length > 1)
	//   : team2.bowling.filter(player => player.bowler_name && player.bowler_name.trim().length > 1);
  
	// console.log("Filtered Bowling Data:", JSON.stringify(bowlingData, null, 2));
	
	return (
		<div className="scorecard">
			<div className="scorecard-tabs-section">
				<ul className="scorecard-tabs">
					<li
						className={`scorecard-link${activeLink === "Betting" ? " active" : ""}`}
						onClick={(e) => handleLinkClick("Betting", e)}
					>
						{STRINGS.BETTING_LINK}
					</li>
					<li
						className={`scorecard-link${activeLink === "Bowling" ? " active" : ""}`}
						onClick={(e) => handleLinkClick("Bowling", e)}
					>
						{STRINGS.BOWLING_LINK}
					</li>
					<li
						className={`scorecard-link${activeLink === "Fall of Wicket" ? " active" : ""}`}
						onClick={(e) => handleLinkClick("Fall of Wicket", e)}
					>
						{STRINGS.FALL_OF_WICKET_LINK}
					</li>
					<li
						className={`scorecard-link${activeLink === "Partnership" ? " active" : ""}`}
						onClick={(e) => handleLinkClick("Partnership", e)}
					>
						{STRINGS.PARTNERSHIPS_LINK}
					</li>
					<li
						className={`scorecard-link${activeLink === "Overs" ? " active" : ""}`}
						onClick={(e) => handleLinkClick("Overs", e)}
					>
						{STRINGS.OVERS_LINK}
					</li>
				</ul>
			</div>

			{activeLink === "Betting" && (
				<>
					<table className="scorecard-betting">
						<thead>
							<tr>
								<th style={{ textAlign: "left" }}>{STRINGS.BATSMAN_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.RUNS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.BALLS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.FOURS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.SIXES_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.STRIKE_RATE_HEADER}</th>
							</tr>
						</thead>
						<tbody>
							{(selectedTeam === matchData.team1.team_name ? matchData.team1.batting : matchData.team2.batting).map((player, index) => (
							<tr key={index}>
								<td className="name" style={{ textAlign: "left" }}>{player.batsman_name}{player.is_not_out === 1 ? "*" : ""}<small style={{ fontSize: "14px", fontWeight: "500"}}>{formatOutInfo(player)}</small></td>
								<td style={{ textAlign: "right", color: "#030311", fontSize: "16px", fontWeight: "500"  }}>{player.total_runs}</td>
								<td style={{ textAlign: "right", color: "#030311", fontSize: "16px", fontWeight: "500" }}>{player.total_balls}</td>
								<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{player.total_fours}</td>
								<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{player.total_sixes}</td>
								<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{player.strike_rate?.toFixed(2)}</td>
							</tr>
							))}
						</tbody>
					</table>
					<div className="extra-section">
						<label className="extra">{STRINGS.EXTRA_LABEL}</label>
						<label className="ten">{selectedTeam === matchData.team1.team_name ? matchData.team1.inning_total.extra?.total || 0 : matchData.team2.inning_total.extra?.total || 0}</label>
						<label className="extra-details">{STRINGS.EXTRA_DETAILS(
							selectedTeam === matchData.team1.team_name ? matchData.team1.inning_total.extra?.bye || 0 : matchData.team2.inning_total.extra?.bye || 0,
							selectedTeam === matchData.team1.team_name ? matchData.team1.inning_total.extra?.leg_bye || 0 : matchData.team2.inning_total.extra?.leg_bye || 0,
							selectedTeam === matchData.team1.team_name ? matchData.team1.inning_total.extra?.wide_ball || 0 : matchData.team2.inning_total.extra?.wide_ball || 0,
							selectedTeam === matchData.team1.team_name ? matchData.team1.inning_total.extra?.no_ball || 0 : matchData.team2.inning_total.extra?.no_ball || 0
						)}</label>
					</div>
				</>
			)}

			{activeLink === "Bowling" && (
				<>
					<table className="scorecard-bowling">
						<thead>
							<tr>
								<th style={{ textAlign: "left" }}>{STRINGS.BOWLER_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.OVERS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.MAIDENS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.RUNS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.WICKETS_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.ECONOMY_HEADER}</th>
							</tr>
						</thead>
						<tbody>
							{(selectedTeam === matchData.team1.team_name ? matchData.team1.bowling : matchData.team2.bowling).map((player, index) =>
							
							{
								return (
									<tr key={index}>
										<td className="name" onClick={() => openPopup(player)} style={{ cursor: "pointer", textAlign: "left" }}>{player.bowler_name}<img src={IMAGES.VECTOR2} alt={STRINGS.BOWLER_DROPDOWN_ALT} className="bowler-dropdown" onClick={() => openPopup(player)} /></td>
										<td style={{ textAlign: "right", color: "#030311", fontSize: "16px", fontWeight: "500" }}>{player.total_over}</td>
										<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{player.total_maiden_over}</td>
										<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{player.total_run}</td>
										<td style={{ textAlign: "right", color: "#030311", fontSize: "16px", fontWeight: "500" }}>{player.total_wicket}</td>
										<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{player.economy?.toFixed(2)}</td>
									</tr>
									)
							}
							
							)}
						</tbody>
					</table>
				</>
			)}

			{activeLink === "Fall of Wicket" && (
				<>
					<table class="scorecard-fall-of-wicket">
						<thead>
							<tr>
								<th style={{ textAlign: "left" }}>{STRINGS.BATSMAN_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.SCORE_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.OVER_HEADER}</th>
							</tr>
						</thead>
						<tbody>
							{((selectedTeam === matchData.team1.team_name ? matchData.team1.fall_of_wicket : matchData.team2.fall_of_wicket) || []).length > 0 ? ((selectedTeam === matchData.team1.team_name ? matchData.team1.fall_of_wicket : matchData.team2.fall_of_wicket).map((wicket, index) => (
								<tr key={index}>
									<td className="name" style={{ textAlign: "left" }}>{wicket.out_player_name}</td>
									<td style={{ textAlign: "right", color: "#030311", fontSize: "16px", fontWeight: "500" }}>{`${wicket.total_runs}/${wicket.total_wicket}`}</td>
									<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{wicket.over_couter}</td>
								</tr>
							))) : (
								<tr>
									<td colSpan="3" className="batter-cell" style={{ textAlign: "center" }}>
										{STRINGS.NO_FALL_OF_WICKETS}
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</>
			)}

			{activeLink === "Partnership" && (
				<>
					<table class="scorecard-partnership">
						<thead>
							<tr>
								<th style={{ textAlign: "left" }}>{STRINGS.BATSMAN_HEADER} 1</th>
								<th style={{ textAlign: "left" }}>{STRINGS.BATSMAN_HEADER} 2</th>
								<th style={{ textAlign: "right" }}>{STRINGS.EXTRA_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.SCORE_HEADER}</th>
								<th style={{ textAlign: "right" }}>{STRINGS.BALL_HEADER}</th>
							</tr>
						</thead>
						<tbody>
							{((selectedTeam === matchData.team1.team_name ? matchData.team1.partnership : matchData.team2.partnership) || []).length > 0 ? ((selectedTeam === matchData.team1.team_name ? matchData.team1.partnership : matchData.team2.partnership).map((partner, index) => (
								<tr key={index}>
									<td className="name" style={{ textAlign: "left" }}>{partner.batsman_1_name}<br /><span style={{ fontSize: "12px",fontWeight: "500" }}>{partner.batsman_1_total_run}</span><span style={{fontSize: "12px", fontWeight: "500"}}> ({partner.batsman_1_total_ball})</span></td>
									<td className="name" style={{ textAlign: "left" }}>{partner.batsman_2_name}<br /><span style={{ fontSize: "12px",fontWeight: "500" }}>{partner.batsman_2_total_run}</span><span style={{fontSize: "12px", fontWeight: "500"}}> ({partner.batsman_2_total_ball})</span></td>
									<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{partner.extra}</td>
									<td style={{ textAlign: "right", color: "#030311", fontSize: "16px", fontWeight: "500" }}>{partner.score}</td>
									<td style={{ textAlign: "right", color: "#717171", fontSize: "16px", fontWeight: "500" }}>{partner.ball}</td>
								</tr>
							))) : (
								<tr>
									<td colSpan="5" style={{ fontSize: "16px", color: "#3747DE", fontWeight: "700", textAlign: "center" }}>
										{STRINGS.NO_PARTNERSHIP_DATA}
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</>
			)}

			{activeLink === "Overs" && (
				<div className="overs-container">
					{((selectedTeam === matchData.team1.team_name ? matchData.team1.over_history : matchData.team2.over_history) || []).length > 0 ? (
						(selectedTeam === matchData.team1.team_name ? matchData.team1.over_history : matchData.team2.over_history).map((over, index) => (
							<div key={index} className="over-box">
								<div style={{ display: "flex", justifyContent: "space-between" }}>
									<label className="wicket-score">
										{STRINGS.WICKET_SCORE(over.over_number, over.total_run_from_over)}
									</label>
									<label className="bowler-info">
										<MarqueeText text={`${over?.bowler_name} to ${over?.batsmans_list}`} />
									</label>
								</div>
								<div className="dots-container">
									{over.ball_history.map((ball, ballIndex) => {
										let dotClass = "dot back"
										let displayRun = ball.runs
										let displayText = ""

										if (ball.is_out) {
											dotClass = "dot redin"
											displayText = "WK"
										} else if (ball.is_four || ball.is_six) {
											dotClass = "dot gilin"
										} else if (ball.is_wide_ball) {
											dotClass = "dot back"
											displayText = "WD"
										} else if (ball.is_no_ball) {
											dotClass = "dot back"
											displayText = "NB"
										} else if (ball.is_bye || ball.is_leg_bye) {
											dotClass = "dot back"
											displayText = ball.is_bye ? "B" : "LB"
										}

										return (
											<div
												key={ballIndex}
											>
												<span className={dotClass}>{displayRun}</span>
												{displayText && (<span style={{ fontWeight: "500", fontSize: "12px", lineHeight: "16px", textAlign: "center", color: "#717171"}}>{displayText}</span>)}
											</div>
										)
									})}
								</div>
							</div>
						))
					) : (
						<div style={{ textAlign: "center", fontSize: "16px", color: "#3747DE", fontWeight: "700", padding: "20px" }}>
							{STRINGS.NO_OVERS_DATA}
						</div>
					)}
				</div> 
			)}
		</div>
	)
}

export default Scorecard