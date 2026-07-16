Write-Host "Uploading to /tmp..."
& scp -r .\dist grigorash@nepman.website:/tmp/dist-deploy

Write-Host "Moving to /var/www and fixing permissions..."
scp -r ./dist grigorash@nepman.website:/tmp/dist-deploy
ssh grigorash@nepman.website 'sudo rm -rf /var/www/nepman.website/* && sudo mv /tmp/dist-deploy/dist/* /var/www/nepman.website/ && sudo chown -R www-data:www-data /var/www/nepman.website && sudo chmod -R 755 /var/www/nepman.website'

Write-Host "Done."
